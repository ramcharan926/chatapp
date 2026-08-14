import express from "express";
//The router doesn't do the actual database work. It just says which function should handle which request.
//router decides where the request goes where 
import {
  getConversationsForSidebar,
  getMessages,
  getUsersForSidebar,
  sendMessage,
} from "../controllers/message.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";
import { upload } from "../middleware/upload.middleware.js";

const router = express.Router();
//This creates a small group of message-related routes.

router.use(protectRoute);
//Every route below this line must first pass through protectRoute

router.get("/users", getUsersForSidebar);
router.get("/conversations", getConversationsForSidebar);
router.get("/:id", getMessages);
router.post("/send/:id", upload.single("media"), sendMessage);

export default router;
