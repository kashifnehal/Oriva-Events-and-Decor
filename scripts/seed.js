const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Demo data
const cities = [
  { name: 'Mumbai', slug: 'mumbai', state: 'Maharashtra' },
  { name: 'Delhi', slug: 'delhi', state: 'Delhi' },
  { name: 'Bangalore', slug: 'bangalore', state: 'Karnataka' },
  { name: 'Hyderabad', slug: 'hyderabad', state: 'Telangana' },
  { name: 'Chennai', slug: 'chennai', state: 'Tamil Nadu' },
];

const products = [
  {
    title: 'Red Roses Anniversary Package',
    slug: 'red-roses-anniversary-package',
    description: 'Beautiful rose garden themed decoration perfect for anniversaries',
    longDescription: 'Create magical moments with our premium rose garden setup. Includes fresh roses, ambient lighting, and elegant ornaments.',
    price: 25000,
    originalPrice: 35000,
    category: 'anniversary',
    images: JSON.stringify(['https://images.unsplash.com/photo-1519167631667-23d08fbb4ee5?w=500', 'https://images.unsplash.com/photo-1514432324607-2e467f4af445?w=500']),
    thumbnail: 'https://images.unsplash.com/photo-1519167631667-23d08fbb4ee5?w=500',
    maxGuests: 50,
    duration: '4 hours',
    inclusions: JSON.stringify(['50 fresh red roses', 'LED ambient lighting', 'Ornamental arch', 'Table decorations', 'Music system']),
    colors: JSON.stringify(['Red', 'White', 'Pink']),
    includedItems: JSON.stringify([
      { item: 'Fresh Roses', quantity: '50', unit: 'pieces' },
      { item: 'LED String Lights', quantity: '100', unit: 'meters' },
      { item: 'Ornamental Arch', quantity: '1', unit: 'piece' },
      { item: 'Table Centerpieces', quantity: '5', unit: 'pieces' },
      { item: 'Bluetooth Speaker', quantity: '1', unit: 'piece' }
    ]),
    faqs: JSON.stringify([
      { question: 'Can we customize the colors?', answer: 'Yes, we offer customization in red, white, and pink themes.' },
      { question: 'What is the setup time?', answer: 'Setup typically takes 2-3 hours depending on venue.' },
      { question: 'Do you provide installation?', answer: 'Yes, our team will install all decorations.' }
    ]),
    deliveryInfo: JSON.stringify({
      baseDelivery: 'Free within 15km radius',
      additionalCharge: '₹50 per km beyond 15km',
      minimumOrderValue: '₹15000',
      deliveryTime: '7 days advance booking required'
    }),
    careInfo: JSON.stringify({
      flowerCare: 'Fresh roses should be kept in cool temperature. Mist them regularly.',
      setupTips: 'Decorations should be set up just before the event for freshness.',
      weatherNote: 'Outdoor setup requires protection from heavy rain.'
    }),
    rating: 4.5,
    ratingCount: 128,
  },
  {
    title: 'Gold Birthday Balloon Decoration',
    slug: 'gold-birthday-balloon-decoration',
    description: 'Elegant golden birthday celebration with luxurious balloons',
    longDescription: 'Make birthdays unforgettable with our premium gold-themed balloon decoration package.',
    price: 15000,
    originalPrice: 22000,
    category: 'birthday',
    images: JSON.stringify(['https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=500', 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=500']),
    thumbnail: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=500',
    maxGuests: 100,
    duration: '3 hours',
    inclusions: JSON.stringify(['Gold and silver balloons', 'String lights', 'Cake table setup', 'Gift area decoration']),
    colors: JSON.stringify(['Gold', 'Silver', 'White', 'Black']),
    includedItems: JSON.stringify([
      { item: 'Gold Balloons', quantity: '150', unit: 'pieces' },
      { item: 'Silver Balloons', quantity: '100', unit: 'pieces' },
      { item: 'LED String Lights', quantity: '50', unit: 'meters' },
      { item: 'Cake Table Backdrop', quantity: '1', unit: 'piece' },
      { item: 'Gift Display Stand', quantity: '3', unit: 'pieces' }
    ]),
    faqs: JSON.stringify([
      { question: 'How long do balloons last?', answer: 'Latex balloons last 1-2 days. Foil balloons last 2-3 weeks.' },
      { question: 'Can you create custom shapes?', answer: 'Yes, we can create arches, columns, and custom shapes.' },
      { question: 'What happens if balloons pop?', answer: 'We always bring 15% extra balloons for contingency.' }
    ]),
    deliveryInfo: JSON.stringify({
      baseDelivery: 'Free within 20km radius',
      additionalCharge: '₹30 per km beyond 20km',
      minimumOrderValue: '₹10000',
      deliveryTime: '5 days advance booking'
    }),
    careInfo: JSON.stringify({
      balloonCare: 'Keep inflated balloons away from sharp objects.',
      storageNote: 'Before inflation, store in cool, dry place.',
      popping: 'Balloons may pop with temperature changes - room temperature is ideal.'
    }),
    rating: 4.8,
    ratingCount: 245,
  },
  {
    title: 'Pastel Baby Shower Decoration',
    slug: 'pastel-baby-shower-decoration',
    description: 'Soft and sweet pastel colored baby shower decoration',
    price: 12000,
    originalPrice: 18000,
    category: 'baby-shower',
    images: JSON.stringify(['https://images.unsplash.com/photo-1543269863-cbf427effbad?w=500', 'https://images.unsplash.com/photo-1531971589569-0f2fcb009cb1?w=500']),
    thumbnail: 'https://images.unsplash.com/photo-1543269863-cbf427effbad?w=500',
    maxGuests: 60,
    duration: '3 hours',
    inclusions: JSON.stringify(['Pastel balloons', 'Floral arrangements', 'Diaper cake display', 'Gift wrapping station']),
    colors: JSON.stringify(['Mint Green', 'Pale Pink', 'Soft Yellow', 'Lavender']),
    includedItems: JSON.stringify([
      { item: 'Pastel Balloons', quantity: '200', unit: 'pieces' },
      { item: 'Artificial Flowers', quantity: '50', unit: 'stems' },
      { item: 'Diaper Cake (3-tier)', quantity: '1', unit: 'piece' },
      { item: 'Gift Wrapping Table', quantity: '1', unit: 'setup' },
      { item: 'Backdrop Banner', quantity: '1', unit: 'piece' }
    ]),
    faqs: JSON.stringify([
      { question: 'Are the flowers real or artificial?', answer: 'We use high-quality artificial flowers that look fresh.' },
      { question: 'Can we customize the diaper cake?', answer: 'Yes, we can customize size and color scheme.' },
      { question: 'Is the backdrop reusable?', answer: 'Yes, the banner is high-quality and reusable.' }
    ]),
    deliveryInfo: JSON.stringify({
      baseDelivery: 'Free within 15km',
      additionalCharge: '₹40 per km beyond 15km',
      minimumOrderValue: '₹9000',
      deliveryTime: '3 days advance booking'
    }),
    careInfo: JSON.stringify({
      storage: 'Store decorations in dry place before event.',
      humid: 'Decorations work best in air-conditioned venues.',
      reuse: 'Most items can be reused for future events.'
    }),
    rating: 4.6,
    ratingCount: 89,
  },
  {
    title: 'Premium Complete Kids Birthday Setup',
    slug: 'premium-complete-kids-birthday-setup',
    description: 'Complete kids birthday decoration with themed setup',
    price: 18000,
    originalPrice: 26000,
    category: 'birthday',
    images: JSON.stringify(['https://images.unsplash.com/photo-1599122580577-04bb2e20b318?w=500', 'https://images.unsplash.com/photo-1530627346881-b72b27e84530?w=500']),
    thumbnail: 'https://images.unsplash.com/photo-1599122580577-04bb2e20b318?w=500',
    maxGuests: 80,
    duration: '4 hours',
    inclusions: JSON.stringify(['Theme balloons', 'Cake table setup', 'Photo backdrop', 'Gift arrangement']),
    colors: JSON.stringify(['Rainbow', 'Blue', 'Pink', 'Purple']),
    includedItems: JSON.stringify([
      { item: 'Theme Balloons', quantity: '300', unit: 'pieces' },
      { item: 'Cake Table Arch', quantity: '1', unit: 'piece' },
      { item: 'Photo Backdrop', quantity: '1', unit: '8x10 ft' },
      { item: 'Gift Display Table', quantity: '2', unit: 'pieces' },
      { item: 'Table Runners & Drapes', quantity: '10', unit: 'pieces' }
    ]),
    faqs: JSON.stringify([
      { question: 'What themes are available?', answer: 'We have 20+ themes including superheroes, princesses, and animals.' },
      { question: 'Can we have outdoor setup?', answer: 'Yes, we provide outdoor-ready decorations.' },
      { question: 'Do you provide party supplies?', answer: 'We focus on decoration. Party supplies can be arranged separately.' }
    ]),
    deliveryInfo: JSON.stringify({
      baseDelivery: 'Free within 25km',
      additionalCharge: '₹25 per km beyond 25km',
      minimumOrderValue: '₹12000',
      deliveryTime: '5 days advance booking'
    }),
    careInfo: JSON.stringify({
      setup: 'Best results in climate-controlled indoor venues.',
      maintenance: 'Balloons check every 2 hours for any deflation.',
      cleanup: 'We provide complete post-event cleanup.' 
    }),
    rating: 4.7,
    ratingCount: 156,
  },
  {
    title: 'Romantic Marriage Proposal Setup',
    slug: 'romantic-marriage-proposal-setup',
    description: 'Create the perfect proposal moment with stunning setup',
    price: 20000,
    originalPrice: 28000,
    category: 'proposal',
    images: JSON.stringify(['https://images.unsplash.com/photo-1519741497674-611481863552?w=500', 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=500']),
    thumbnail: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=500',
    maxGuests: 30,
    duration: '2 hours',
    inclusions: JSON.stringify(['Custom backdrop', 'Ring pillow', 'Rose petals', 'Lighting effects', 'Photography coordination']),
    colors: JSON.stringify(['Red', 'Gold', 'Rose Gold', 'Pink']),
    includedItems: JSON.stringify([
      { item: 'Custom Backdrop', quantity: '1', unit: 'piece' },
      { item: 'Fresh Rose Petals', quantity: '2', unit: 'kg' },
      { item: 'Ring Pillow', quantity: '1', unit: 'piece' },
      { item: 'LED Fairy Lights', quantity: '100', unit: 'pieces' },
      { item: 'Scented Candles', quantity: '20', unit: 'pieces' }
    ]),
    faqs: JSON.stringify([
      { question: 'Do you handle photography?', answer: 'We coordinate with photographers but don\'t provide photography.' },
      { question: 'Can wedding planners customize setup?', answer: 'Yes, full customization available for unique proposals.' },
      { question: 'What if it rains?', answer: 'We have backup indoor setups and weather-resistant options.' }
    ]),
    deliveryInfo: JSON.stringify({
      baseDelivery: 'Free within 30km',
      additionalCharge: '₹20 per km beyond 30km',
      minimumOrderValue: '₹15000',
      deliveryTime: '10 days advance booking for premium customization'
    }),
    careInfo: JSON.stringify({
      planning: 'Coordinate proposal timing at least 2 weeks in advance.',
      weather: 'Check weather forecast and have indoor backup plan.',
      gifts: 'Ring pillow can be personalized with couple\'s names.'
    }),
    rating: 4.9,
    ratingCount: 234,
  },
  {
    title: 'Corporate Conference & Event Setup',
    slug: 'corporate-conference-event-setup',
    description: 'Professional corporate event decoration and setup',
    price: 40000,
    originalPrice: 55000,
    category: 'corporate',
    images: JSON.stringify(['https://images.unsplash.com/photo-1552664730-d307ca884978?w=500', 'https://images.unsplash.com/photo-1540575467063-178f50002c4b?w=500']),
    thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500',
    maxGuests: 200,
    duration: '6 hours',
    inclusions: JSON.stringify(['Company branding', 'Stage setup', 'LED displays', 'Table arrangements', 'Professional lighting']),
    colors: JSON.stringify(['Corporate Blue', 'Silver', 'Gold', 'Custom Brand Colors']),
    includedItems: JSON.stringify([
      { item: 'Stage Setup', quantity: '1', unit: 'complete' },
      { item: 'LED Backdrop', quantity: '1', unit: '15x8 ft' },
      { item: 'Table Decorations', quantity: '20', unit: 'tables' },
      { item: 'Entrance Arch', quantity: '1', unit: 'piece' },
      { item: 'Professional Lighting', quantity: '12', unit: 'fixtures' }
    ]),
    faqs: JSON.stringify([
      { question: 'Do you provide AV setup?', answer: 'Basic lighting setup included. AV coordination available.' },
      { question: 'Can we use company logos?', answer: 'Yes, custom branding and logos fully supported.' },
      { question: 'What\'s the lead time?', answer: 'Minimum 10 days for corporate events for proper planning.' }
    ]),
    deliveryInfo: JSON.stringify({
      baseDelivery: 'Free for events within city limits above ₹35000',
      additionalCharge: '₹50 per km for outer areas',
      minimumOrderValue: '₹30000',
      deliveryTime: '10 days advance booking required'
    }),
    careInfo: JSON.stringify({
      coordination: 'Dedicated event coordinator assigned for your event.',
      insurance: 'Event insurance and liability coverage included.',
      warranty: 'Full replacement guarantee for damaged decorations.'
    }),
    rating: 4.8,
    ratingCount: 312,
  },
];

async function main() {
  try {
    console.log('🌱 Seeding database...');

    // Clear existing data
    await prisma.product.deleteMany();
    await prisma.city.deleteMany();
    console.log('✓ Cleared existing data');

    // Create cities
    for (const city of cities) {
      await prisma.city.create({ data: city });
    }
    console.log(`✓ Created ${cities.length} cities`);

    // Create products
    for (const product of products) {
      await prisma.product.create({ data: product });
    }
    console.log(`✓ Created ${products.length} products`);

    console.log('✅ Database seeded successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();
