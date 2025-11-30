import express from "express";
import { getChatHistory, sendMessage } from "../controllers/chatController.js";
import userAuthMiddleware from "../middlewares/userAuthMiddleware.js";

const router = express.Router();

// Apply authentication middleware to all routes
router.use(userAuthMiddleware);

// GET /chat/history - Get chat history for the authenticated user
router.get("/history", getChatHistory);

// POST /chat/send - Send a message to the chatbot
router.post("/send", sendMessage);

export default router;