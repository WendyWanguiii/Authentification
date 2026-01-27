import mongoose, { Schema, model, models } from "mongoose";

const UserSchema = new Schema({
  email: {
    type: String,
    unique: true, 
    required: [true, "Email is required"],
    lowercase: true,
  },
  
  password: {
    type: String,
    required: [true, "Password is required"],
  },
}, { timestamps: true }); 

const User = models.User || model("User", UserSchema);
export default User;