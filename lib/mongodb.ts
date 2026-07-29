import mongoose from 'mongoose';

/**
 * Cached Mongoose connection to avoid reconnecting on every request in dev
 * and serverless invocations.
 */
type MongooseCache = { conn: typeof mongoose | null };

const globalWithMongoose = global as typeof global & {
  mongoose?: MongooseCache;
};

const cached: MongooseCache = globalWithMongoose.mongoose ?? { conn: null };

if (!globalWithMongoose.mongoose) {
  globalWithMongoose.mongoose = cached;
}

/**
 * Connect to MongoDB using the `MONGODB_URI` environment variable.
 *
 * The "not set" warning is intentionally deferred to call-time (rather than
 * module-load time) so that `next build`'s "Collecting page data" phase does
 * not emit noise for dynamic API routes that are only ever invoked at runtime.
 */
export async function connectToDatabase() {
  if (cached.conn) return cached.conn;

  const MONGODB_URI = process.env.MONGODB_URI || '';

  if (!MONGODB_URI) {
    console.warn('MONGODB_URI is not set. Connect will fail until configured.');
    return mongoose;
  }

  const conn = await mongoose.connect(MONGODB_URI);
  cached.conn = conn;
  return conn;
}