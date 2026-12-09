// ---------------------------------------------------------------
//  EDIT THIS FILE to customise the website.
//  Restaurant details, menu, prices, images, reviews – all here.
// ---------------------------------------------------------------

// Helper to build Unsplash image URLs (change width/quality if needed).
// To use your own photos: put them in /public/images and use "/images/your-photo.jpg".
const photo = (id, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

// Helper for free-licensed photos hosted on Wikimedia Commons.
// Use the exact file name from the commons.wikimedia.org "File:" page.
const commons = (file, w = 900) =>
  `https://en.wikipedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${w}`;

export const restaurant = {
  name: 'K.K.Restaurant',
  tagline: 'Premium South Indian Dining',
  address: '1st Floor, Bhoomi & Buildings, Near Pole Star, OMR Road (Opposite Vivira Mall), Navalur, Chennai – 600130',
  phone: '9876543210',
  email: 'kkrestaurant@gmail.com',
  hours: [
    { days: 'Monday – Friday', time: '7:30 AM – 10:30 PM' },
    { days: 'Saturday – Sunday', time: '7:30 AM – 10:30 PM' },
  ],
  // Replace the "#"-less URLs below with your real social pages.
  social: [
    { label: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/' },
    { label: 'Facebook', icon: 'facebook', url: 'https://www.facebook.com/' },
    { label: 'YouTube', icon: 'youtube', url: 'https://www.youtube.com/' },
  ],
};

export const navLinks = [
  { label: 'Home', target: 'home' },
  { label: 'About', target: 'about' },
  { label: 'Menu', target: 'menu' },
  { label: 'Gallery', target: 'gallery' },
  { label: 'Contact', target: 'contact' },
];

export const biryaniImage = '/images/chicken-biryani.jpg';
export const heroImage = biryaniImage;
export const aboutImage = photo('photo-1517248135467-4c7edcad34c4', 1000);

// type: 'veg' | 'non-veg'   price: number in rupees
export const menuItems = [
  {
    id: 5,
    name: 'Chicken Biryani',
    description: 'Fragrant seeraga samba rice layered with tender marinated chicken and house spice blend.',
    price: 320,
    type: 'non-veg',
    image: biryaniImage,
  },
  {
    id: 3,
    name: 'Ghee Pongal',
    description: 'Comforting rice and moong dal slow-cooked with pepper, cumin, cashews and pure ghee.',
    price: 120,
    type: 'veg',
    image: photo('photo-1630383249896-424e482df921'),
  },
  {
    id: 4,
    name: 'South Indian Meals',
    description: 'Traditional banana-leaf meal with rice, sambar, rasam, poriyal, kootu, curd and payasam.',
    price: 260,
    type: 'veg',
    image: photo('photo-1585937421612-70a008356fbe'),
  },
  {
    id: 1,
    name: 'Masala Dosa',
    description: 'Crisp golden dosa filled with spiced potato masala, served with coconut chutney and sambar.',
    price: 140,
    type: 'veg',
    image: photo('photo-1668236543090-82eba5ee5976'),
  },
  {
    id: 2,
    name: 'Idli Sambar',
    description: 'Soft steamed rice cakes with piping hot lentil sambar and freshly ground chutneys.',
    price: 90,
    type: 'veg',
    image: photo('photo-1589301760014-d929f3979dbc'),
  },
  {
    id: 6,
    name: 'Paneer Butter Masala',
    description: 'Soft paneer cubes in a rich, velvety tomato-butter gravy, finished with cream.',
    price: 280,
    type: 'veg',
    image: photo('photo-1631452180519-c014fe946bc7'),
  },
  {
    id: 7,
    name: 'Classic Dosa',
    description: 'Paper-thin, golden dosa from our stone-ground batter, served hot with chutneys and sambar.',
    price: 110,
    type: 'veg',
    image: commons('Dosa_Classic.jpg'),
  },
  {
    id: 8,
    name: 'Chicken Chettinad',
    description: 'Chettinad-style chicken curry slow-cooked with freshly roasted spices, black pepper and curry leaves.',
    price: 340,
    type: 'non-veg',
    image: commons('Chicken_Chettinad_01.JPG'),
  },
  {
    id: 10,
    name: 'Paneer Tikka',
    description: 'Marinated paneer cubes grilled until smoky and charred at the edges, served with mint chutney.',
    price: 260,
    type: 'veg',
    image: commons('Paneer_Tikka_Seek.JPG'),
  },
  {
    id: 9,
    name: 'Kadai Paneer',
    description: 'Paneer tossed with capsicum and onion in a robust, freshly ground kadai masala.',
    price: 290,
    type: 'veg',
    image: commons('Kadai_Paneer.JPG'),
  },
  {
    id: 11,
    name: 'Rava Kesari',
    description: 'Traditional semolina sweet cooked in ghee with saffron, cardamom and roasted cashews.',
    price: 90,
    type: 'veg',
    image: commons('Sooji_Halwa_(Rava_Sheera).jpg'),
  },
  {
    id: 12,
    name: 'Filter Coffee',
    description: 'Strong decoction coffee with frothy hot milk, served the traditional way in a dabarah set.',
    price: 60,
    type: 'veg',
    image: commons('Filter_Kaapi_at_Sarvana_Bhavan_Restaurant,_Chennai,_Tamil_Nadu.jpg'),
  },
];

export const features = [
  {
    icon: 'leaf',
    title: 'Fresh Ingredients',
    text: 'Vegetables, spices and coconut sourced fresh every morning from trusted local farms.',
  },
  {
    icon: 'spice',
    title: 'Authentic South Indian Taste',
    text: 'Time-honoured family recipes, stone-ground batters and slow-cooked gravies.',
  },
  {
    icon: 'chef',
    title: 'Experienced Chefs',
    text: 'Our kitchen is led by chefs with decades of experience in traditional South Indian cooking.',
  },
  {
    icon: 'sofa',
    title: 'Comfortable Dining',
    text: 'A warm, elegant space for family meals, celebrations and quiet evenings.',
  },
];

export const galleryImages = [
  { src: biryaniImage, alt: 'Aromatic chicken biryani in a serving pot', size: '' },
  { src: photo('photo-1668236543090-82eba5ee5976', 1000), alt: 'Crisp masala dosa served with chutneys', size: 'tall' },
  { src: commons('Kadai_Paneer.JPG', 1000), alt: 'Kadai paneer with capsicum and onion', size: '' },
  { src: photo('photo-1517248135467-4c7edcad34c4', 1000), alt: 'Warm and elegant restaurant interior', size: 'wide' },
  { src: photo('photo-1585937421612-70a008356fbe', 800), alt: 'Traditional South Indian meal on a banana leaf', size: '' },
  { src: photo('photo-1414235077428-338989a2e8c0', 1000), alt: 'Elegant plated dining experience', size: 'wide' },
  { src: photo('photo-1555396273-367ea4eb4db5', 800), alt: 'Cosy restaurant seating with warm lighting', size: 'tall' },
  { src: photo('photo-1589301760014-d929f3979dbc', 800), alt: 'Steamed idlis with sambar and chutney', size: '' },
  { src: photo('photo-1559339352-11d035aa65de', 800), alt: 'Guests enjoying a meal together', size: '' },
];

export const reviews = [
  {
    name: 'Ananya R.',
    rating: 5,
    text: 'The ghee pongal and filter coffee took me straight back to my grandmother’s kitchen. Warm service too.',
  },
  {
    name: 'Karthik S.',
    rating: 5,
    text: 'Best masala dosa I have had in years – crisp, golden and the sambar was perfectly balanced.',
  },
  {
    name: 'Meera N.',
    rating: 4,
    text: 'Lovely ambience for a family lunch. The banana-leaf meals are generous and full of flavour.',
  },
];

// Reservation time slots (24h value, label shown to the user)
export const timeSlots = [
  '07:30', '09:30', '11:30', '13:30', '15:30', '17:30', '19:30', '21:30',
].map((t) => {
  const [h, m] = t.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return { value: t, label: `${hour12}:${String(m).padStart(2, '0')} ${suffix}` };
});
