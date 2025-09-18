const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../src/models/Product');

dotenv.config({ path: __dirname + '/../.env' });

const MONGO = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/uae_dev';

const seed = async () => {
  await mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected to MongoDB for seeding');

  const examples = [
    {
      key: 'sewing-machine-basic',
      title: 'SewMaster 1000 (Basic)',
      category: 'Machines',
      description: 'Reliable entry-level sewing machine for beginners.',
      price: 899,
      images: ['https://images.pexels.com/photos/461124/pexels-photo-461124.jpeg?auto=compress&cs=tinysrgb&w=800'] ,
      attributes: { brand: 'SewMaster', model: '1000', skill: 'beginner' },
      stock: 12
    },
    {
      key: 'premium-fabric-silk',
      title: 'Pure Silk Fabric - Cream (2m)',
      category: 'Fabrics',
      description: 'High-quality silk ideal for bridal and formal garments.',
      price: 199,
      images: ['https://images.pexels.com/photos/551399/pexels-photo-551399.jpeg?auto=compress&cs=tinysrgb&w=800'],
      attributes: { material: 'silk', width: '1.5m', color: 'cream' },
      stock: 40
    },
    {
      key: 'thread-starter-kit',
      title: 'Thread Starter Kit (50 spools)',
      category: 'Accessories',
      description: 'A curated color set for beginners and pros alike.',
      price: 129,
      images: ['https://images.pexels.com/photos/205776/pexels-photo-205776.jpeg?auto=compress&cs=tinysrgb&w=800'],
      attributes: { count: 50 },
      stock: 100
    }
  ];

  for (const p of examples) {
    const exists = await Product.findOne({ key: p.key });
    if (!exists) {
      await Product.create(p);
      console.log('Inserted', p.key);
    } else {
      console.log('Already exists', p.key);
    }
  }

  console.log('Seeding complete');
  process.exit(0);
};

seed().catch((err) => { console.error(err); process.exit(1); });
