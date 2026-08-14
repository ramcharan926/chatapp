import mongoose from "mongoose";


const userSchema = new mongoose.Schema(
  {
    clerkId: {
      type: String,
      required: true,//field is neccessary
      unique: true,//it should be unique
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    fullName: {
      type: String,
      required: true,
    },
    profilePic: {
      type: String,
      default: "",
    },
  },
  //is memeber since 2015
  { timestamps: true }, // createdAt & updatedAt
);

const User = mongoose.model("User", userSchema);

export default User;//Make User available to other JavaScript files so they can import it.
