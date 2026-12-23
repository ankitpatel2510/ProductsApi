const mongoose = require("mongoose");
// const uri =
//   "mongodb+srv://ankitkalmodiya3:CVqay5OCdxBUUxvQ@akapi.sw3hy5s.mongodb.net/ankitAPI";

const connectDB = () => {
  mongoose
    .connect(process.env.MONGODB_URL)
    .then(() => console.log("Database connected"))
    .catch((err) => console.error("Connection error:", err));

  // try {
  //   await mongoose.connect(uri);
  //   console.log("connection successful to MongoDB");
  // } catch (error) {
  //   console.error("database connection failedd");
  // }
};

module.exports = connectDB;
