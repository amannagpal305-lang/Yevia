import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting YEVIA database seed...');

  // Clean existing database records safely
  await prisma.emergencyRequest.deleteMany();
  await prisma.review.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.premiumSubscription.deleteMany();
  await prisma.coinTransaction.deleteMany();
  await prisma.walletTransaction.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.wallet.deleteMany();
  await prisma.providerProfile.deleteMany();
  await prisma.service.deleteMany();
  await prisma.serviceCategory.deleteMany();
  await prisma.address.deleteMany();
  await prisma.userProfile.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash('YeviaPass123!', 10);

  // 1. Create Base Users
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@yevia.com',
      passwordHash,
      name: 'YEVIA Executive Admin',
      role: 'ADMIN',
      phone: '+18005550100',
      profile: {
        create: {
          bio: 'YEVIA Platform Operations Administrator',
          preferredCurrency: 'USD',
        },
      },
      wallet: {
        create: {
          balance: 10000.0,
          coinsBalance: 50000,
        },
      },
    },
  });

  const customerUser = await prisma.user.create({
    data: {
      email: 'alex@example.com',
      passwordHash,
      name: 'Alex Morgan',
      role: 'CUSTOMER',
      phone: '+18005550101',
      profile: {
        create: {
          bio: 'Frequent YEVIA user for daily rides and food delivery.',
          emergencyContactName: 'Jordan Morgan',
          emergencyContactPhone: '+18005550199',
        },
      },
      wallet: {
        create: {
          balance: 250.0,
          coinsBalance: 1200,
        },
      },
      addresses: {
        create: [
          {
            title: 'Home Apartment',
            street: '742 Evergreen Terrace',
            city: 'Springfield',
            state: 'OR',
            zipCode: '97477',
            isDefault: true,
            latitude: 44.0462,
            longitude: -123.022,
          },
        ],
      },
    },
  });

  const premiumUser = await prisma.user.create({
    data: {
      email: 'elena@example.com',
      passwordHash,
      name: 'Elena Rostova (Premium)',
      role: 'PREMIUM_CUSTOMER',
      phone: '+18005550102',
      profile: {
        create: {
          bio: 'YEVIA Black Elite Member',
          autoPayEnabled: true,
          emergencyContactName: 'Dmitri Rostova',
          emergencyContactPhone: '+18005550198',
        },
      },
      wallet: {
        create: {
          balance: 1500.0,
          coinsBalance: 8500,
        },
      },
      premiumSub: {
        create: {
          planType: 'ANNUAL',
          status: 'ACTIVE',
          freeRidesRemaining: 2,
          autoPayElectricity: true,
          startsAt: new Date(),
          expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
        },
      },
      addresses: {
        create: [
          {
            title: 'Penthouse',
            street: '100 Ocean Drive, Suite 400',
            city: 'Miami',
            state: 'FL',
            zipCode: '33139',
            isDefault: true,
            latitude: 25.7781,
            longitude: -80.1313,
          },
        ],
      },
    },
  });

  const providerUser = await prisma.user.create({
    data: {
      email: 'pro.drive@yevia.com',
      passwordHash,
      name: 'Marcus Vance',
      role: 'SERVICE_PROVIDER',
      phone: '+18005550103',
      providerProfile: {
        create: {
          businessName: 'Vance Executive Mobility & Care',
          bio: 'Licensed premium chauffeur & certified home specialist with over 8 years experience.',
          rating: 4.95,
          totalCompleted: 342,
          isVerified: true,
          isAvailable: true,
          currentLatitude: 25.779,
          currentLongitude: -80.132,
        },
      },
      wallet: {
        create: {
          balance: 3400.0,
          coinsBalance: 420,
        },
      },
    },
  });

  console.log(`✅ Seeded users: Admin (${adminUser.email}), Customer (${customerUser.email}), Premium (${premiumUser.email}), Provider (${providerUser.email})`);

  // 2. Service Categories
  const categories = [
    {
      slug: 'travel',
      name: 'Travel & Mobility',
      description: 'Cabs, Bus tickets, Metro passes, Scooter rentals, Chauffeurs, and Full-Day Car Hire.',
      icon: 'Car',
      type: 'TRAVEL',
    },
    {
      slug: 'home',
      name: 'Home Services',
      description: 'Verified plumbers, electricians, carpenters, painters, AC repair, and deep home cleaning.',
      icon: 'Wrench',
      type: 'HOME',
    },
    {
      slug: 'food',
      name: 'Food & Express Grocery',
      description: 'Restaurant delivery, quick groceries in 15 mins, and catering.',
      icon: 'Utensils',
      type: 'FOOD',
    },
    {
      slug: 'lifestyle',
      name: 'Lifestyle & Care',
      description: 'Pet walking, home salon, laundry express, and personal concierges.',
      icon: 'Sparkles',
      type: 'LIFESTYLE',
    },
    {
      slug: 'emergency',
      name: 'Emergency Assistance',
      description: 'Instant SOS alert, 24/7 towing, battery jumpstart, and urgent medical transport.',
      icon: 'ShieldAlert',
      type: 'EMERGENCY',
    },
  ];

  for (const catData of categories) {
    const createdCat = await prisma.serviceCategory.create({ data: catData });

    // Seed Services under each category
    if (catData.slug === 'travel') {
      await prisma.service.createMany({
        data: [
          { categoryId: createdCat.id, slug: 'cab-standard', name: 'YEVIA Go Cab', description: 'Affordable urban rides', basePrice: 12.5, priceUnit: 'per_trip', estimatedTime: '5-8 mins pickup' },
          { categoryId: createdCat.id, slug: 'bus-pass', name: 'Intercity Bus Ticket', description: 'Intercity transport booking', basePrice: 25.0, priceUnit: 'per_ticket', estimatedTime: 'Scheduled' },
          { categoryId: createdCat.id, slug: 'scooter-rental', name: 'YEVIA Electric Scooter', description: 'Dockless e-scooter unlock & ride', basePrice: 2.0, priceUnit: 'per_unlock', isPremiumOnly: false, estimatedTime: 'Instant' },
          { categoryId: createdCat.id, slug: 'chauffeur-hire', name: 'Private Chauffeur', description: 'On-demand executive driver', basePrice: 45.0, priceUnit: 'per_hour', isPremiumOnly: true, estimatedTime: '15 mins' },
          { categoryId: createdCat.id, slug: 'full-day-hire', name: 'Full-Day Car Hire', description: 'Dedicated vehicle & driver for 8 hrs', basePrice: 180.0, priceUnit: 'per_day', isPremiumOnly: true, estimatedTime: 'Scheduled' },
        ],
      });
    } else if (catData.slug === 'home') {
      await prisma.service.createMany({
        data: [
          { categoryId: createdCat.id, slug: 'plumber-repair', name: 'Emergency Plumbing', description: 'Leak fix, pipe replacement & drain unclog', basePrice: 35.0, priceUnit: 'per_hour', estimatedTime: '30 mins' },
          { categoryId: createdCat.id, slug: 'electrician-service', name: 'Master Electrician', description: 'Wiring, breaker inspection, fixture install', basePrice: 40.0, priceUnit: 'per_hour', estimatedTime: '30 mins' },
          { categoryId: createdCat.id, slug: 'ac-repair', name: 'AC Servicing & Gas Refill', description: 'Deep coil cleaning & refrigerant refill', basePrice: 65.0, priceUnit: 'per_unit', estimatedTime: '45 mins' },
          { categoryId: createdCat.id, slug: 'home-cleaning', name: 'Deep Apartment Cleaning', description: 'Sanitization & full apartment deep clean', basePrice: 90.0, priceUnit: 'per_service', estimatedTime: '2-3 hours' },
        ],
      });
    } else if (catData.slug === 'food') {
      await prisma.service.createMany({
        data: [
          { categoryId: createdCat.id, slug: 'food-delivery', name: 'YEVIA Eats Express', description: 'Hot meals delivered from top local restaurants', basePrice: 3.99, priceUnit: 'delivery_fee', estimatedTime: '20-30 mins' },
          { categoryId: createdCat.id, slug: 'grocery-quick', name: '15-Min Quick Grocery', description: 'Fresh produce & daily essentials', basePrice: 2.99, priceUnit: 'delivery_fee', estimatedTime: '15 mins' },
        ],
      });
    } else if (catData.slug === 'lifestyle') {
      await prisma.service.createMany({
        data: [
          { categoryId: createdCat.id, slug: 'pet-walker', name: 'Certified Pet Walker', description: '30 or 60 min dog walking & GPS tracker', basePrice: 20.0, priceUnit: 'per_walk', estimatedTime: '20 mins' },
          { categoryId: createdCat.id, slug: 'home-salon', name: 'At-Home Hair & Beauty', description: 'Professional stylist comes to your door', basePrice: 50.0, priceUnit: 'per_service', estimatedTime: 'Scheduled' },
          { categoryId: createdCat.id, slug: 'laundry-express', name: 'Doorstep Wash & Fold', description: 'Pickup, wash, fold & 24hr return', basePrice: 15.0, priceUnit: 'per_bag', estimatedTime: '24 hours' },
        ],
      });
    } else if (catData.slug === 'emergency') {
      await prisma.service.createMany({
        data: [
          { categoryId: createdCat.id, slug: 'sos-dispatch', name: 'Instant SOS Security Alert', description: 'Dispatches emergency response team to live GPS location', basePrice: 0.0, priceUnit: 'free', estimatedTime: 'Immediate' },
          { categoryId: createdCat.id, slug: 'towing-roadside', name: 'Flatbed Towing Service', description: '24/7 roadside breakdown tow', basePrice: 75.0, priceUnit: 'per_callout', estimatedTime: '15-20 mins' },
        ],
      });
    }
  }

  console.log('✅ Seeded 5 service categories and initial services.');
  console.log('🎉 YEVIA DB Seeding complete!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
