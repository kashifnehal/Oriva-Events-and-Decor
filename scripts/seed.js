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
    title: 'Romantic Rose Garden Setup',
    slug: 'romantic-rose-garden',
    description: 'Beautiful rose garden themed decoration perfect for anniversaries and proposals',
    longDescription: 'Create magical moments with our premium rose garden setup. Includes fresh roses, ambient lighting, and elegant ornaments.',
    price: 25000,
    originalPrice: 35000,
    category: 'romantic',
    images: JSON.stringify(['https://via.placeholder.com/500?text=Rose+Garden', 'https://via.placeholder.com/500?text=Rose+Setup+2']),
    thumbnail: 'https://via.placeholder.com/500?text=Rose+Garden',
    maxGuests: 50,
    duration: '4 hours',
    inclusions: JSON.stringify(['50 fresh roses', 'LED lighting', 'Ornamental arch', 'Table decorations', 'Music system']),
    rating: 4.5,
    ratingCount: 128,
  },
  {
    title: 'Birthday Party Gold Theme',
    slug: 'birthday-party-gold-theme',
    description: 'Elegant golden birthday celebration setup',
    longDescription: 'Make birthdays unforgettable with our gold-themed decoration package.',
    price: 15000,
    originalPrice: 22000,
    category: 'birthday',
    images: JSON.stringify(['https://via.placeholder.com/500?text=Gold+Party', 'https://via.placeholder.com/500?text=Gold+Setup']),
    thumbnail: 'https://via.placeholder.com/500?text=Gold+Party',
    maxGuests: 100,
    duration: '3 hours',
    inclusions: JSON.stringify(['Gold balloons', 'String lights', 'Cake table setup', 'Gift area decoration']),
    rating: 4.8,
    ratingCount: 245,
  },
  {
    title: 'Baby Shower Pastel Paradise',
    slug: 'baby-shower-pastel-paradise',
    description: 'Soft and sweet pastel colored baby shower decoration',
    price: 12000,
    originalPrice: 18000,
    category: 'baby-shower',
    images: JSON.stringify(['https://via.placeholder.com/500?text=Baby+Shower', 'https://via.placeholder.com/500?text=Baby+Setup']),
    thumbnail: 'https://via.placeholder.com/500?text=Baby+Shower',
    maxGuests: 60,
    duration: '3 hours',
    inclusions: JSON.stringify(['Pastel balloons', 'Floral arrangements', 'Diaper cake display', 'Gift wrapping station']),
    rating: 4.6,
    ratingCount: 89,
  },
  {
    title: 'Anniversary Luxe Decor',
    slug: 'anniversary-luxe-decor',
    description: 'Premium anniversary celebration with luxury decorations',
    price: 30000,
    originalPrice: 45000,
    category: 'anniversary',
    images: JSON.stringify(['https://via.placeholder.com/500?text=Anniversary+Luxe', 'https://via.placeholder.com/500?text=Luxe+Setup']),
    thumbnail: 'https://via.placeholder.com/500?text=Anniversary+Luxe',
    maxGuests: 80,
    duration: '5 hours',
    inclusions: JSON.stringify(['Premium flowers', 'Chandelier setup', 'Candlelight arrangement', 'Romantic backdrop', 'DJ setup']),
    rating: 4.9,
    ratingCount: 167,
  },
  {
    title: 'Proposal Magic Experience',
    slug: 'proposal-magic-experience',
    description: 'Create the perfect proposal moment with our magical setup',
    price: 20000,
    originalPrice: 28000,
    category: 'proposal',
    images: JSON.stringify(['https://via.placeholder.com/500?text=Proposal+Magic', 'https://via.placeholder.com/500?text=Magic+Setup']),
    thumbnail: 'https://via.placeholder.com/500?text=Proposal+Magic',
    maxGuests: 30,
    duration: '2 hours',
    inclusions: JSON.stringify(['Custom backdrop', 'Ring pillow', 'Rose petals', 'Lighting effects', 'Photographer coordination tips']),
    rating: 4.7,
    ratingCount: 234,
  },
  {
    title: 'Corporate Event Elegance',
    slug: 'corporate-event-elegance',
    description: 'Professional corporate event decoration',
    price: 40000,
    originalPrice: 55000,
    category: 'corporate',
    images: JSON.stringify(['https://via.placeholder.com/500?text=Corporate+Event', 'https://via.placeholder.com/500?text=Event+Setup']),
    thumbnail: 'https://via.placeholder.com/500?text=Corporate+Event',
    maxGuests: 200,
    duration: '6 hours',
    inclusions: JSON.stringify(['Company branding', 'Stage setup', 'LED displays', 'Table arrangements', 'Professional lighting']),
    rating: 4.4,
    ratingCount: 156,
  },
  {
    title: 'Garden Party Paradise',
    slug: 'garden-party-paradise',
    description: 'Outdoor garden themed party decoration',
    price: 18000,
    originalPrice: 26000,
    category: 'birthday',
    images: JSON.stringify(['https://via.placeholder.com/500?text=Garden+Party', 'https://via.placeholder.com/500?text=Garden+Setup']),
    thumbnail: 'https://via.placeholder.com/500?text=Garden+Party',
    maxGuests: 120,
    duration: '4 hours',
    inclusions: JSON.stringify(['Floral arches', 'String lights', 'Picnic setup', 'Garden furniture', 'Centerpieces']),
    rating: 4.5,
    ratingCount: 112,
  },
  {
    title: 'Bollywood Night Special',
    slug: 'bollywood-night-special',
    description: 'Glamorous Bollywood themed party decoration',
    price: 22000,
    originalPrice: 32000,
    category: 'birthday',
    images: JSON.stringify(['https://via.placeholder.com/500?text=Bollywood+Night', 'https://via.placeholder.com/500?text=Bollywood+Setup']),
    thumbnail: 'https://via.placeholder.com/500?text=Bollywood+Night',
    maxGuests: 150,
    duration: '4 hours',
    inclusions: JSON.stringify(['Movie posters', 'Red carpet', 'Theater lights', 'Glitter decorations', 'Dance floor setup']),
    rating: 4.8,
    ratingCount: 189,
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
