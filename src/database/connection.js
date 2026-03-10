require("dotenv").config();
const mongoose = require("mongoose");

async function connect() {
  try {
    await mongoose.connect(process.env.MONGO_URI); 
    console.log("MongoDB conectado ");
  } catch (error) {
    console.error("Erro ao conectar MongoDB:", error);
  }
}

module.exports = connect;