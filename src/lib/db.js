import mongoose from 'mongoose';

const globalForMongoose = globalThis;

if (!globalForMongoose._mongooseCache) {
  globalForMongoose._mongooseCache = { conn: null, promise: null };
}

export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  const cache = globalForMongoose._mongooseCache;
  if (cache.conn && mongoose.connection.readyState === 1) {
    return cache.conn;
  }

  if (!cache.promise) {
    mongoose.set('strictQuery', true);
    cache.promise = mongoose
      .connect(uri, { serverSelectionTimeoutMS: 8000 })
      .then((m) => m)
      .catch((err) => {
        cache.promise = null;
        console.warn('[MongoDB Atlas] Connection failed:', err.message);
        return null;
      });
  }

  cache.conn = await cache.promise;
  return cache.conn;
}
