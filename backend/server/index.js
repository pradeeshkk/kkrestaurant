import { createServer } from 'node:http';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { MongoClient } from 'mongodb';

const envFile = resolve(dirname(fileURLToPath(import.meta.url)), '../.env');
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (match && process.env[match[1]] === undefined) {
      process.env[match[1]] = match[2].replace(/^(['"])(.*)\1$/, '$2');
    }
  }
}

const port = Number(process.env.PORT || 3001);
const uri = process.env.MONGODB_URI;
const databaseName = process.env.MONGODB_DB || 'kkrestaurant';
const frontendOrigin = process.env.FRONTEND_ORIGIN;
const allowedTimes = new Set(['07:30', '09:30', '11:30', '13:30', '15:30', '17:30', '19:30', '21:30']);
const client = uri ? new MongoClient(uri) : null;
let database;

async function addReservation(database, date, time, reservation) {
  const collection = database.collection('reservations');
  const slotId = `${date}T${time}`;
  const availableSlot = {
    _id: slotId,
    $expr: { $lt: [{ $size: { $ifNull: ['$bookings', []] } }, 20] },
  };
  const update = { $push: { bookings: reservation }, $setOnInsert: { date, time } };

  // The conditional update atomically claims one of the 20 tables for this slot.
  const existing = await collection.updateOne(availableSlot, update);
  if (existing.modifiedCount === 1) return true;

  // Create the slot record if this is its first reservation. Concurrent first
  // bookings can race here, so a duplicate key retries the conditional update.
  try {
    await collection.insertOne({ _id: slotId, date, time, bookings: [reservation] });
    return true;
  } catch (error) {
    if (error.code !== 11000) throw error;
    const retry = await collection.updateOne(availableSlot, update);
    return retry.modifiedCount === 1;
  }
}

if (client) {
  client.connect()
    .then(() => {
      database = client.db(databaseName);
      console.log(`Connected to MongoDB database "${databaseName}"`);
    })
    .catch((error) => console.error('MongoDB connection failed:', error.message));
} else {
  console.warn('MONGODB_URI is not set. Add it to your environment to accept reservations.');
}

const send = (res, status, payload) => {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
};

const server = createServer(async (req, res) => {
  const origin = req.headers.origin;
  if (frontendOrigin && origin === frontendOrigin) {
    res.setHeader('Access-Control-Allow-Origin', frontendOrigin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  if (req.method === 'GET' && req.url === '/api/health') {
    return send(res, 200, { ok: true, database: Boolean(database) });
  }

  if (req.method !== 'POST' || req.url !== '/api/reservations') {
    return send(res, 404, { error: 'Not found.' });
  }

  if (!database) {
    return send(res, 503, { error: 'Reservations are temporarily unavailable. Please call the restaurant.' });
  }

  try {
    let body = '';
    for await (const chunk of req) {
      body += chunk;
      if (body.length > 16_384) return send(res, 413, { error: 'Request is too large.' });
    }

    const input = JSON.parse(body);
    const name = String(input.name || '').trim();
    const email = String(input.email || '').trim();
    const phone = String(input.phone || '').trim();
    const date = String(input.date || '');
    const time = String(input.time || '');
    const guests = Number(input.guests);
    const requests = String(input.requests || '').trim().slice(0, 1000);
    if (name.length < 2 || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ||
        !/^[6-9]\d{9}$/.test(phone.replace(/[\s-]/g, '').replace(/^(\+91|91|0)/, '')) ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date) || !allowedTimes.has(time) ||
        !Number.isInteger(guests) || guests < 1 || guests > 20) {
      return send(res, 400, { error: 'Please check your reservation details and try again.' });
    }

    const reservation = {
      name,
      email,
      phone,
      date,
      time,
      guests,
      requests,
      createdAt: new Date(),
    };
    const saved = await addReservation(database, date, time, reservation);
    if (!saved) {
      return send(res, 409, { error: 'All 20 tables are already reserved for this date and time. Please choose another slot.' });
    }
    return send(res, 201, { ok: true });
  } catch (error) {
    if (error instanceof SyntaxError) return send(res, 400, { error: 'Invalid reservation data.' });
    console.error('Reservation save failed:', error.message);
    return send(res, 500, { error: 'Could not save your reservation. Please try again.' });
  }
});

server.listen(port, () => console.log(`Reservation API listening on http://localhost:${port}`));

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, async () => {
    server.close();
    await client?.close();
    process.exit(0);
  });
}
