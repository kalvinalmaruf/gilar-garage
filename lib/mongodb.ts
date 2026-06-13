import { MongoClient, type Db } from "mongodb";

const dbName = process.env.MONGODB_DB || "gilar-garage";

const globalForMongo = globalThis as typeof globalThis & {
  _mongoClientPromise?: Promise<MongoClient>;
};

async function getMongoClient() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI belum diatur.");
  }

  if (process.env.NODE_ENV === "development") {
    if (!globalForMongo._mongoClientPromise) {
      const client = new MongoClient(uri);
      globalForMongo._mongoClientPromise = client.connect();
    }

    return globalForMongo._mongoClientPromise;
  }

  const client = new MongoClient(uri);
  return client.connect();
}

export async function getDatabase(): Promise<Db> {
  const mongoClient = await getMongoClient();
  return mongoClient.db(dbName);
}