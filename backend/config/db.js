import mongoose from "mongoose";

export const ConnectDb = async () => {
  try {

    const mongoStr = await mongoose.connect(`${process.env.MONGO_URI}/resume`);
    console.log("mongodb connected : ",mongoStr.connection.host);

  }
  catch(error) {
    console.log("error whle connecting mongodb : ",error);
  }
}