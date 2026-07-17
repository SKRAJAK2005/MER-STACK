import mongoose from "mongoose";
import dns from "node:dns";
dns.setDefaultResultOrder("ipv4first")
dns.setServers(['8.8.8.8', '1.1.1.1']);

const connectDB = async () => {
  try {
    const conn = await mongoose.connect("mongodb+srv://Rajak43b0:Va71566233@cluster0.yanzvbg.mongodb.net/PlacementDB?appName=Cluster0")
    
    console.log(`MongoDB is connected: ${conn.connection.host}`);
  } catch (error) {
    console.log("Database connection failed");
    console.log(error.message);
    process.exit(1);
  }
};

export default connectDB;