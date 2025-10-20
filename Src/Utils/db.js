const mongoose = require("mongoose");

const connectToDB = async () => {
  try {
    const dbName = process.env.DB_NAME;

    // connect to local MongoDB database
    await mongoose.connect(`mongodb://localhost:27017/${dbName}`,{
        autoIndex:true,
        maxPoolSize:10,
        serverSelectionTimeoutMS:5000
    });

    
  } catch (err) {
    console.error(" Error while connecting to MongoDB:", err);
  }
};
module.exports= connectToDB
