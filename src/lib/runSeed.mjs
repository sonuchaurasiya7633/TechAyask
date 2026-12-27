import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

dotenv.config();

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);
  const db = mongoose.connection.db;
  const adminExists = await db.collection('users').findOne({ role: 'admin' });
  if (!adminExists) {
    const hash = await bcrypt.hash(process.env.DEFAULT_ADMIN_PASSWORD || 'Techayask@2026', 10);
    await db.collection('users').insertOne({
      name: 'techAyask Admin',
      email: 'admin@techayask.com',
      company: 'techAyask',
      password: hash,
      role: 'admin',
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    console.log('Seeded CMS admin: admin@techayask.com / Techayask@2026');
  } else {
    console.log('CMS admin already exists:', adminExists.email);
  }
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
