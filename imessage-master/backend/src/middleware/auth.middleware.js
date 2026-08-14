import { getAuth } from "@clerk/express";
import User from "../models/user.model.js";
//// Middleware to protect routes and check the logged-in user
export async function protectRoute(req, res, next) {
  try {
    //// Get the logged-in user's Clerk ID
    const { userId } = getAuth(req);
    //// If user is not logged in, reject the request
    if (!userId) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }
      // Find the same user in our MongoDB database
    const user = await User.findOne({ clerkId: userId });
    // // If user is not found in MongoDB, reject the request
    if (!user) {
      res.status(404).json({ message: "User profile is not synced yet" });
      return;
    }
    //// Store the user in req so the next controller can use it
    req.user = user;
    // User is authenticated → continue to the next function
    next();
  } catch (error) {
    console.error("Error in protectRoute middleware:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
}
