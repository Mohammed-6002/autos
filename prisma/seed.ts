import { PrismaClient } from '../lib/generated/prisma/client';
import dotenv from 'dotenv';
dotenv.config();

const prisma = new PrismaClient({
  datasourceUrl: process.env.DATABASE_URL,
});


async function main() {
  console.log('🌱 Start seeding...');

  // Clear existing data
  console.log('🗑️  Clearing existing data...');
  await prisma.auto.deleteMany();

  // Seed cars
  console.log('🚗 Creating cars...');
  
  const autos = await prisma.auto.createMany({
    data: [
      {
        merk: 'Volkswagen',
        model: 'Golf',
        bouwjaar: 2020,
      },
      {
        merk: 'Toyota',
        model: 'Corolla',
        bouwjaar: 2019,
      },
      {
        merk: 'BMW',
        model: '3 Serie',
        bouwjaar: 2021,
      },
      {
        merk: 'Mercedes-Benz',
        model: 'C-Klasse',
        bouwjaar: 2022,
      },
      {
        merk: 'Opel',
        model: 'Astra',
        bouwjaar: 2018,
      },
      {
        merk: 'Ford',
        model: 'Focus',
        bouwjaar: 2020,
      },
      {
        merk: 'Audi',
        model: 'A4',
        bouwjaar: 2021,
      },
    ],
  });

  console.log(`✅ Created ${autos.count} cars`);
  console.log('🎉 Seeding completed successfully!');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error('❌ Error during seeding:', e);
    await prisma.$disconnect();
    process.exit(1);
  });

