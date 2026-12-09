import { createServer } from 'node:http';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { MongoClient } from 'mongodb';

const envFile = resolve(dirname(fileURLToPath(import.meta.url)), '../.env');
const serverDir = dirname(fileURLToPath(import.meta.url));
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
const knowledgeFile = resolve(serverDir, 'knowledge-base.txt');
const knowledgeText = existsSync(knowledgeFile) ? readFileSync(knowledgeFile, 'utf8') : '';
const knowledgeChunks = [...knowledgeText.matchAll(/CHUNK\s+\d+\s+TOPIC:\s*(.*?)\s+ALSO ASKED AS:\s*(.*?)\s+CONTENT:\s*(.*?)(?=\n-{10,}|$)/gs)]
  .map((match) => ({ topic: match[1].trim(), questions: match[2].trim(), content: match[3].trim() }));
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

const stopWords = new Set(['what', 'where', 'when', 'how', 'does', 'your', 'you', 'the', 'are', 'is', 'can', 'do', 'for', 'and', 'with', 'have', 'price', 'please', 'tell', 'about', 'restaurant']);
const aliases = new Map([
  ...['located', 'location', 'address', 'directions', 'reach', 'find'].map((word) => [word, 'location']),
  ...['open', 'opening', 'close', 'closing', 'time', 'today', 'hours'].map((word) => [word, 'hours']),
  ...['saturday', 'saturdays', 'sunday', 'sundays', 'weekend', 'weekends'].map((word) => [word, 'weekend']),
  ...['book', 'booking', 'reserve', 'reservation', 'table'].map((word) => [word, 'reservation']),
  ...['deliver', 'delivery', 'delivered'].map((word) => [word, 'delivery']),
]);
function answerQuestion(rawQuestion) {
  const question = rawQuestion.toLowerCase().replace(/[^\p{L}\p{N}\s₹]/gu, ' ');
  const words = [...new Set(question.split(/\s+/).filter((word) => word.length > 2 && !stopWords.has(word)).map((word) => aliases.get(word) || word))];
  if (!words.length) return null;
  const ranked = knowledgeChunks.map((chunk) => {
    const haystack = `${chunk.topic} ${chunk.questions} ${chunk.content}`.toLowerCase();
    const topic = chunk.topic.toLowerCase();
    const score = words.reduce((total, word) => total + (topic.includes(word) ? 3 : haystack.includes(word) ? 1 : 0), 0);
    return { chunk, score };
  }).sort((a, b) => b.score - a.score);
  if (!ranked[0] || ranked[0].score < 2 || (ranked[1] && ranked[0].score === ranked[1].score)) return null;

  const { topic, content } = ranked[0].chunk;
  if (topic === 'Reservation Information' || /reservation/i.test(topic)) {
    return 'You can send a reservation request using the form on this page. Requests are for 1–20 guests at the listed time slots; submitting one does not automatically confirm a booking.';
  }
  if (topic === 'Opening Hours') return 'We’re open 7:30 AM–10:30 PM Monday to Friday, and 7:30 AM–11:30 PM on Saturdays and Sundays.';
  if (topic === 'Contact Details') return 'Call us at 9876543210 or email kkrestaurant@gmail.com.';
  if (topic === 'Home Delivery Availability') return 'We don’t offer home delivery. You’re welcome to dine in or order takeaway.';
  if (topic === 'Catering Availability') return 'We don’t provide catering. We do accept bulk meal orders with a minimum of 10 meals.';
  if (topic === 'Parking Availability') return 'Free parking is available for restaurant customers.';
  if (topic === 'Birthday Celebrations') return 'Yes, birthday celebrations are free upon request. Please mention it when planning your visit or reservation.';
  if (topic === 'Anniversary Celebrations') return 'Yes, anniversary celebrations are free upon request. Please mention it when planning your visit or reservation.';
  if (topic === 'Bulk Meal Orders') return 'We accept bulk meal orders starting at 10 meals. Please call 9876543210 to discuss arrangements.';
  if (topic === 'Food Serving Time') return 'Food usually takes about 20–30 minutes to be served at the restaurant. The actual time can vary with the order and how busy it is.';
  if (topic === 'Menu Overview') return 'Our listed menu includes South Indian vegetarian dishes, chicken dishes, desserts, and beverages. Ask me about a dish for its listed price.';
  const sentences = content.split(/(?<=[.!?])\s+/).filter(Boolean);
  return sentences.slice(0, 2).join(' ');
}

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

  if (req.method === 'POST' && req.url === '/api/chat') {
    try {
      let body = '';
      for await (const chunk of req) {
        body += chunk;
        if (body.length > 4_096) return send(res, 413, { error: 'Message is too long.' });
      }
      const input = JSON.parse(body);
      const question = String(input.message || '').trim();
      if (!question || question.length > 500) return send(res, 400, { error: 'Please enter a message under 500 characters.' });
      const answer = answerQuestion(question);
      return send(res, 200, { answer: answer || "I'm sorry, I don't have that information right now. Please call K.K. Restaurant at 9876543210 for help." });
    } catch (error) {
      if (error instanceof SyntaxError) return send(res, 400, { error: 'Invalid message.' });
      console.error('Chat request failed:', error.message);
      return send(res, 500, { error: 'Buttler could not answer just now. Please try again.' });
    }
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
