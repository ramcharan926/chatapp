import mongoose from "mongoose";
//function tot connect our backend to mongodb
export async function connectDB() {
  try {
    //get url from env
    const mongoUri = process.env.MONGO_URI;
//if url not exists
    if (!mongoUri) {
      throw new Error("MONGO_URI is required");
    }
//conn to mongodb
    const conn = await mongoose.connect(mongoUri);

    console.log("MongoDB connected", conn.connection.host);
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
    // 1 means failed, 0 means success
  }
}
