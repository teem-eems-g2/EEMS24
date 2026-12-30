const mongoose = require("mongoose");

const connectDB = async () => {
  const uri = process.env.MONGO_URI && process.env.MONGO_URI.trim();
  if (!uri) {
    console.error(
      "MongoDB connection error: MONGO_URI environment variable is not set"
    );
    process.exit(1);
  }

  const authority = uri.match(/^mongodb(?:\+srv)?:\/\/([^/?#]+)/i)?.[1];
  if (authority && authority.indexOf("@") !== authority.lastIndexOf("@")) {
    console.error(
      "MongoDB connection error: MONGO_URI contains an unencoded '@' in the username or password. Encode '@' as '%40'."
    );
    process.exit(1);
  }

  try {
    await mongoose.connect(uri);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
