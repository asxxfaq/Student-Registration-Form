const mongoose = require("mongoose");

const connect_db = async () => {
  await mongoose.connect(process.env.MONGO_URI, {
    dbName: process.env.MONGO_DATABASE_NAME,
  });
  console.log(" MongoDB Connected");
};

module.exports = connect_db;
