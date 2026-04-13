const mongoose = require("mongoose");

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDb connected ✅");
    } catch (error) {
        console.error(error);
        console.log("MongoDB connection Error❌");
        process.exit(1);

    }

}

module.exports = connectDB;