const mongoose = require("mongoose");

const connectToDatabase = async () => {
  try {
    await mongoose.connect(`mongodb+srv://${process.env.mogodb_username}:${process.env.mogodb_password}@cursonodejs.ktf2vmb.mongodb.net/?retryWrites=true&w=majority&appName=CursoNodeJs`,);
    console.log("Conectado ao MongoDB!");
  } catch (error) {
    console.error("Erro ao conectar ao MongoDB:", error);
  }
};

module.exports = connectToDatabase;
