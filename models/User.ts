import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: {
    type: String,
    unique: true,
    required: true,
  },
  image: String,
  password: {
    type: String,
    default: null,
  },
});

export default mongoose.models.User || mongoose.model("User", UserSchema);
