const mongoose = require('mongoose');
const Network = require('../models/Network');
const Plan = require('../models/Plan');
const User = require('../models/User');
require('dotenv').config();

// Connect to Database
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/onenetwork');
    console.log('MongoDB Connected for seeding...');
  } catch (error) {
    console.error('Seeding connection error:', error.message);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Network.deleteMany();
    await Plan.deleteMany();
    console.log('Cleared existing Networks and Plans.');

    // Mock Delhi / Mumbai coordinates for coverage heatmap
    // Center Delhi: 28.6139, 77.2090
    // Center Mumbai: 19.0760, 72.8777
    const centerDelhi = { lat: 28.6139, lng: 77.2090 };

    const networksData = [
      {
        name: 'Jio',
        code: 'jio',
        coveragePercent: 95,
        signalStrength: 5,
        has4G: true,
        has5G: true,
        status: 'active',
        coverageHeatmap: [
          { lat: centerDelhi.lat, lng: centerDelhi.lng, radius: 5000, intensity: 0.95 },
          { lat: centerDelhi.lat + 0.02, lng: centerDelhi.lng + 0.02, radius: 4000, intensity: 0.90 },
          { lat: centerDelhi.lat - 0.02, lng: centerDelhi.lng - 0.02, radius: 6000, intensity: 0.85 },
          { lat: centerDelhi.lat + 0.04, lng: centerDelhi.lng - 0.03, radius: 4500, intensity: 0.80 },
        ],
      },
      {
        name: 'Airtel',
        code: 'airtel',
        coveragePercent: 92,
        signalStrength: 4,
        has4G: true,
        has5G: true,
        status: 'active',
        coverageHeatmap: [
          { lat: centerDelhi.lat + 0.01, lng: centerDelhi.lng - 0.01, radius: 5500, intensity: 0.92 },
          { lat: centerDelhi.lat - 0.01, lng: centerDelhi.lng + 0.01, radius: 4500, intensity: 0.88 },
          { lat: centerDelhi.lat + 0.03, lng: centerDelhi.lng + 0.03, radius: 5000, intensity: 0.80 },
          { lat: centerDelhi.lat - 0.03, lng: centerDelhi.lng - 0.04, radius: 4000, intensity: 0.75 },
        ],
      },
      {
        name: 'Vi',
        code: 'vi',
        coveragePercent: 84,
        signalStrength: 3,
        has4G: true,
        has5G: false,
        status: 'active',
        coverageHeatmap: [
          { lat: centerDelhi.lat, lng: centerDelhi.lng, radius: 4500, intensity: 0.84 },
          { lat: centerDelhi.lat + 0.015, lng: centerDelhi.lng - 0.015, radius: 4000, intensity: 0.78 },
          { lat: centerDelhi.lat - 0.025, lng: centerDelhi.lng + 0.025, radius: 3500, intensity: 0.70 },
        ],
      },
      {
        name: 'BSNL',
        code: 'bsnl',
        coveragePercent: 78,
        signalStrength: 3,
        has4G: true,
        has5G: false,
        status: 'active',
        coverageHeatmap: [
          { lat: centerDelhi.lat - 0.01, lng: centerDelhi.lng - 0.015, radius: 6000, intensity: 0.75 },
          { lat: centerDelhi.lat + 0.025, lng: centerDelhi.lng + 0.01, radius: 5000, intensity: 0.70 },
          { lat: centerDelhi.lat - 0.03, lng: centerDelhi.lng + 0.03, radius: 4500, intensity: 0.65 },
        ],
      },
    ];

    const insertedNetworks = await Network.insertMany(networksData);
    console.log('Seeded Networks!');

    // Map network codes to their ObjectIds
    const networkMap = {};
    insertedNetworks.forEach((n) => {
      networkMap[n.code] = n._id;
    });

    const plansData = [
      // Jio Plans (Prepaid 2026 Portfolio)
      {
        networkId: networkMap['jio'],
        name: 'Jio Popular Value',
        price: 189,
        validityDays: 28,
        dataLimit: '2GB Total',
        talktime: 'Unlimited',
        sms: '300 SMS',
        category: 'popular',
        benefits: ['JioTV', 'JioCinema (Basic)', 'JioCloud'],
      },
      {
        networkId: networkMap['jio'],
        name: 'Jio Daily Standard',
        price: 239,
        validityDays: 22,
        dataLimit: '1.5GB/Day',
        talktime: 'Unlimited',
        sms: '100 SMS/Day',
        category: 'popular',
        benefits: ['JioTV', 'JioCinema', 'JioCloud'],
      },
      {
        networkId: networkMap['jio'],
        name: 'Jio Daily Premium',
        price: 299,
        validityDays: 28,
        dataLimit: '1.5GB/Day',
        talktime: 'Unlimited',
        sms: '100 SMS/Day',
        category: 'popular',
        benefits: ['JioTV', 'JioCinema', 'JioCloud'],
      },
      {
        networkId: networkMap['jio'],
        name: 'Jio True 5G Starter',
        price: 349,
        validityDays: 28,
        dataLimit: '2GB/Day',
        talktime: 'Unlimited',
        sms: '100 SMS/Day',
        category: 'unlimited',
        benefits: ['Unlimited 5G Data Included', 'JioCinema Premium', 'JioTV'],
      },
      {
        networkId: networkMap['jio'],
        name: 'Jio True 5G Mega',
        price: 399,
        validityDays: 28,
        dataLimit: '2.5GB/Day',
        talktime: 'Unlimited',
        sms: '100 SMS/Day',
        category: 'unlimited',
        benefits: ['Unlimited 5G Data Included', 'JioCinema Premium', 'JioTV'],
      },
      {
        networkId: networkMap['jio'],
        name: 'Jio Daily Heavy',
        price: 449,
        validityDays: 28,
        dataLimit: '3GB/Day',
        talktime: 'Unlimited',
        sms: '100 SMS/Day',
        category: 'unlimited',
        benefits: ['Unlimited 5G Data Included', 'JioTV', 'JioCinema'],
      },
      {
        networkId: networkMap['jio'],
        name: 'Jio Quarterly Value',
        price: 666,
        validityDays: 84,
        dataLimit: '1.5GB/Day',
        talktime: 'Unlimited',
        sms: '100 SMS/Day',
        category: 'unlimited',
        benefits: ['JioTV', 'JioCinema', 'JioCloud'],
      },
      {
        networkId: networkMap['jio'],
        name: 'Jio Quarterly Standard',
        price: 719,
        validityDays: 84,
        dataLimit: '2GB/Day',
        talktime: 'Unlimited',
        sms: '100 SMS/Day',
        category: 'unlimited',
        benefits: ['JioTV', 'JioCinema', 'JioCloud'],
      },
      {
        networkId: networkMap['jio'],
        name: 'Jio Quarterly Premium',
        price: 749,
        validityDays: 90,
        dataLimit: '2GB/Day',
        talktime: 'Unlimited',
        sms: '100 SMS/Day',
        category: 'popular',
        benefits: ['JioTV', 'JioCinema', 'JioCloud'],
      },
      {
        networkId: networkMap['jio'],
        name: 'Jio Super Saver Quarterly',
        price: 859,
        validityDays: 84,
        dataLimit: '2GB/Day',
        talktime: 'Unlimited',
        sms: '100 SMS/Day',
        category: 'popular',
        benefits: ['Unlimited 5G Data Included', 'JioCinema Premium', 'JioTV'],
      },
      {
        networkId: networkMap['jio'],
        name: 'Jio Amazon Prime Pass',
        price: 1029,
        validityDays: 84,
        dataLimit: '2GB/Day',
        talktime: 'Unlimited',
        sms: '100 SMS/Day',
        category: 'ott',
        benefits: ['Prime Video Mobile Edition (84 days)', 'Unlimited 5G Data'],
      },
      {
        networkId: networkMap['jio'],
        name: 'Jio Netflix Bundle',
        price: 1299,
        validityDays: 84,
        dataLimit: '2GB/Day',
        talktime: 'Unlimited',
        sms: '100 SMS/Day',
        category: 'ott',
        benefits: ['Netflix Basic Included', 'Unlimited 5G Data', 'JioCinema'],
      },
      {
        networkId: networkMap['jio'],
        name: 'Jio Netflix Premium Pack',
        price: 1799,
        validityDays: 84,
        dataLimit: '3GB/Day',
        talktime: 'Unlimited',
        sms: '100 SMS/Day',
        category: 'ott',
        benefits: ['Netflix Mobile Included', 'Unlimited 5G Data', 'JioCloud'],
      },
      {
        networkId: networkMap['jio'],
        name: 'Jio Annual True 5G',
        price: 3599,
        validityDays: 365,
        dataLimit: '2.5GB/Day',
        talktime: 'Unlimited',
        sms: '100 SMS/Day',
        category: 'popular',
        benefits: ['Unlimited 5G Data', '18 Months Google Gemini Pro Access', 'JioTV'],
      },
      {
        networkId: networkMap['jio'],
        name: 'Jio Booster 19',
        price: 19,
        validityDays: 1,
        dataLimit: '1GB',
        talktime: 'None',
        sms: 'None',
        category: 'data',
        benefits: ['Data add-on', 'Valid until current plan expires'],
      },
      {
        networkId: networkMap['jio'],
        name: 'Jio Booster 29',
        price: 29,
        validityDays: 1,
        dataLimit: '2GB',
        talktime: 'None',
        sms: 'None',
        category: 'data',
        benefits: ['Data add-on', 'Valid until current plan expires'],
      },
      {
        networkId: networkMap['jio'],
        name: 'Jio Booster 77',
        price: 77,
        validityDays: 5,
        dataLimit: '3GB',
        talktime: 'None',
        sms: 'None',
        category: 'data',
        benefits: ['High Speed Data Voucher'],
      },
      {
        networkId: networkMap['jio'],
        name: 'Jio Booster 149',
        price: 149,
        validityDays: 30,
        dataLimit: '10GB Total',
        talktime: 'None',
        sms: 'None',
        category: 'data',
        benefits: ['Standalone Data Pack'],
      },
      {
        networkId: networkMap['jio'],
        name: 'Jio Roam SAARC',
        price: 895,
        validityDays: 28,
        dataLimit: '6GB Total',
        talktime: '100 Mins Outgoing',
        sms: '100 SMS',
        category: 'roaming',
        benefits: ['Valid in SAARC countries', 'Free Incoming Calls'],
      },
      {
        networkId: networkMap['jio'],
        name: 'Jio Global World Pass',
        price: 2899,
        validityDays: 10,
        dataLimit: '5GB Total',
        talktime: '100 Mins',
        sms: '100 SMS',
        category: 'roaming',
        benefits: ['Valid in 150+ countries', 'Emergency local support'],
      },

      // Airtel Plans (Prepaid 2026 Portfolio)
      {
        networkId: networkMap['airtel'],
        name: 'Airtel Smart Value',
        price: 199,
        validityDays: 28,
        dataLimit: '2GB Total',
        talktime: 'Unlimited',
        sms: '300 SMS',
        category: 'popular',
        benefits: ['Free Hellotunes', 'Wynk Music Free'],
      },
      {
        networkId: networkMap['airtel'],
        name: 'Airtel Daily Standard',
        price: 299,
        validityDays: 28,
        dataLimit: '1.5GB/Day',
        talktime: 'Unlimited',
        sms: '100 SMS/Day',
        category: 'popular',
        benefits: ['Apollo 24|7 Circle', 'Free Hellotunes', 'Wynk Music'],
      },
      {
        networkId: networkMap['airtel'],
        name: 'Airtel Truly Unlimited 5G',
        price: 349,
        validityDays: 28,
        dataLimit: '1.5GB/Day',
        talktime: 'Unlimited',
        sms: '100 SMS/Day',
        category: 'unlimited',
        benefits: ['Unlimited 5G Data Included', 'Wynk Music', 'Apollo Circle'],
      },
      {
        networkId: networkMap['airtel'],
        name: 'Airtel Daily Premium 5G',
        price: 379,
        validityDays: 28,
        dataLimit: '2GB/Day',
        talktime: 'Unlimited',
        sms: '100 SMS/Day',
        category: 'unlimited',
        benefits: ['Unlimited 5G Data Included', 'Wynk Music', 'Apollo Circle'],
      },
      {
        networkId: networkMap['airtel'],
        name: 'Airtel Daily Super 5G',
        price: 409,
        validityDays: 28,
        dataLimit: '2.5GB/Day',
        talktime: 'Unlimited',
        sms: '100 SMS/Day',
        category: 'unlimited',
        benefits: ['Unlimited 5G Data Included', 'Wynk Music', 'Apollo Circle'],
      },
      {
        networkId: networkMap['airtel'],
        name: 'Airtel Amazon Prime Pass',
        price: 699,
        validityDays: 56,
        dataLimit: '3GB/Day',
        talktime: 'Unlimited',
        sms: '100 SMS/Day',
        category: 'ott',
        benefits: ['56 Days Amazon Prime Membership', 'Airtel Xstream Play', 'Wynk Music'],
      },
      {
        networkId: networkMap['airtel'],
        name: 'Airtel Disney+ Hotstar Pack',
        price: 839,
        validityDays: 84,
        dataLimit: '2GB/Day',
        talktime: 'Unlimited',
        sms: '100 SMS/Day',
        category: 'popular',
        benefits: ['3 Months Disney+ Hotstar Mobile', 'Unlimited 5G Data', 'Wynk Music'],
      },
      {
        networkId: networkMap['airtel'],
        name: 'Airtel Prime Premium Pack',
        price: 979,
        validityDays: 84,
        dataLimit: '2GB/Day',
        talktime: 'Unlimited',
        sms: '100 SMS/Day',
        category: 'ott',
        benefits: ['84 Days Amazon Prime Membership', 'Airtel Xstream Play', 'Wynk Music'],
      },
      {
        networkId: networkMap['airtel'],
        name: 'Airtel Annual 5G',
        price: 3599,
        validityDays: 365,
        dataLimit: '2GB/Day',
        talktime: 'Unlimited',
        sms: '100 SMS/Day',
        category: 'popular',
        benefits: ['Unlimited 5G Data', 'Apollo 24|7 Circle', 'Wynk Music Free'],
      },
      {
        networkId: networkMap['airtel'],
        name: 'Airtel Booster 19',
        price: 19,
        validityDays: 1,
        dataLimit: '1GB',
        talktime: 'None',
        sms: 'None',
        category: 'data',
        benefits: ['Data add-on', 'Valid until current plan expires'],
      },
      {
        networkId: networkMap['airtel'],
        name: 'Airtel Booster 29',
        price: 29,
        validityDays: 1,
        dataLimit: '2GB',
        talktime: 'None',
        sms: 'None',
        category: 'data',
        benefits: ['Data add-on', 'Valid until current plan expires'],
      },
      {
        networkId: networkMap['airtel'],
        name: 'Airtel Booster 65',
        price: 65,
        validityDays: 1,
        dataLimit: '4GB',
        talktime: 'None',
        sms: 'None',
        category: 'data',
        benefits: ['High Speed Data Voucher'],
      },
      {
        networkId: networkMap['airtel'],
        name: 'Airtel Xstream Pack',
        price: 148,
        validityDays: 30,
        dataLimit: '15GB Total',
        talktime: 'None',
        sms: 'None',
        category: 'data',
        benefits: ['28 Days Xstream Play Access (20+ OTTs)'],
      },
      {
        networkId: networkMap['airtel'],
        name: 'Airtel World Pass Lite',
        price: 649,
        validityDays: 1,
        dataLimit: '500MB',
        talktime: '100 Mins',
        sms: '10 SMS',
        category: 'roaming',
        benefits: ['Valid in 150+ countries', 'Emergency local support'],
      },
      {
        networkId: networkMap['airtel'],
        name: 'Airtel World Pass Pro',
        price: 2999,
        validityDays: 10,
        dataLimit: '5GB Total',
        talktime: '100 Mins/Day',
        sms: '100 SMS',
        category: 'roaming',
        benefits: ['Global Roaming Pack'],
      },

      // Vi Plans
      {
        networkId: networkMap['vi'],
        name: 'Vi Hero Unlimited',
        price: 299,
        validityDays: 28,
        dataLimit: '1.5GB/Day',
        talktime: 'Unlimited',
        sms: '100 SMS/Day',
        category: 'popular',
        benefits: ['Binge All Night (12 AM - 6 AM)', 'Weekend Data Rollover', 'Vi Movies & TV'],
      },
      {
        networkId: networkMap['vi'],
        name: 'Vi Long Validity Pack',
        price: 719,
        validityDays: 84,
        dataLimit: '1.5GB/Day',
        talktime: 'Unlimited',
        sms: '100 SMS/Day',
        category: 'unlimited',
        benefits: ['Binge All Night', 'Data Rollover', 'Vi Movies & TV Basic'],
      },
      {
        networkId: networkMap['vi'],
        name: 'Vi Unlimited Data Add-on',
        price: 75,
        validityDays: 7,
        dataLimit: '12GB',
        talktime: 'None',
        sms: 'None',
        category: 'data',
        benefits: ['Skins/Themes for Vi App included'],
      },
      {
        networkId: networkMap['vi'],
        name: 'Vi Disney+ Hotstar Bundle',
        price: 499,
        validityDays: 28,
        dataLimit: '3GB/Day',
        talktime: 'Unlimited',
        sms: '100 SMS/Day',
        category: 'ott',
        benefits: ['1 Year Disney+ Hotstar Mobile', 'Binge All Night', 'Vi Movies & TV Pro'],
      },
      {
        networkId: networkMap['vi'],
        name: 'Vi Global Roam',
        price: 599,
        validityDays: 1,
        dataLimit: '1GB',
        talktime: '50 Mins',
        sms: 'None',
        category: 'roaming',
        benefits: ['Free Incoming Calls', 'Covers Europe & US'],
      },

      // BSNL Plans
      {
        networkId: networkMap['bsnl'],
        name: 'BSNL Popular PV 197',
        price: 197,
        validityDays: 150,
        dataLimit: '2GB/Day for 15 Days',
        talktime: 'Unlimited for 15 Days',
        sms: '100 SMS/Day for 15 Days',
        category: 'popular',
        benefits: ['Zing Music app subscription', '150 days overall SIM validity'],
      },
      {
        networkId: networkMap['bsnl'],
        name: 'BSNL PV 397 Pack',
        price: 397,
        validityDays: 150,
        dataLimit: '2GB/Day for 30 Days',
        talktime: 'Unlimited for 30 Days',
        sms: '100 SMS/Day for 30 Days',
        category: 'unlimited',
        benefits: ['Free PRBT tunes for 30 days', 'Lokdhun contents for 30 days'],
      },
      {
        networkId: networkMap['bsnl'],
        name: 'BSNL Mini Data Add-on',
        price: 16,
        validityDays: 1,
        dataLimit: '2GB',
        talktime: 'None',
        sms: 'None',
        category: 'data',
        benefits: ['Low cost internet access'],
      },
      {
        networkId: networkMap['bsnl'],
        name: 'BSNL Premium PV 999',
        price: 999,
        validityDays: 200,
        dataLimit: 'Unlimited Data (Speed throttle at 80kbps)',
        talktime: 'Unlimited',
        sms: '100 SMS/Day',
        category: 'ott',
        benefits: ['Eros Now Entertainment access', 'Lokdhun Content for 60 days'],
      },
      {
        networkId: networkMap['bsnl'],
        name: 'BSNL Border pack',
        price: 895,
        validityDays: 28,
        dataLimit: '5GB',
        talktime: '150 Mins',
        sms: 'None',
        category: 'roaming',
        benefits: ['Valid in SAARC countries only'],
      },
    ];

    await Plan.insertMany(plansData);
    console.log('Seeded Plans!');

    // Add a default admin account for developers
    // Email: admin@onenetwork.com, Password: admin123password
    const adminExists = await User.findOne({ email: 'admin@onenetwork.com' });
    if (!adminExists) {
      const admin = new User({
        name: 'One Network Admin',
        email: 'admin@onenetwork.com',
        mobile: '9999999999',
        password: 'admin123password',
        role: 'admin',
        isVerified: true,
        aadhaarVerified: true,
      });
      await admin.save();
      console.log('Seeded Default Admin Account!');
    }

    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error.message);
    process.exit(1);
  }
};

seedData();
