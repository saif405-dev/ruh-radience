const mongoose = require("mongoose");

const DB_URI = "mongodb://127.0.0.1:27017/ruhandradiance";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(DB_URI);

    console.clear();

    console.log("╔══════════════════════════════════════╗");
    console.log("║       RUH & RADIANCE SERVER         ║");
    console.log("╚══════════════════════════════════════╝");
    console.log("✅ Database Connected");
    console.log(`🌍 Host     : ${conn.connection.host}`);
    console.log(`📂 Database : ${conn.connection.name}`);
    console.log(`🔗 Status   : Connected`);
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  } catch (err) {
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.error("❌ Database Connection Failed");
    console.error(`⚠️  ${err.message}`);
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    process.exit(1);
  }
};

module.exports = connectDB;