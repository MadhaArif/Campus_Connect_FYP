import Chat from "../models/Chat.js";

// Simple rule-based chatbot responses (can be replaced with AI service later)
const chatbotResponses = {
  "hello": "Hi there! How can I help you today?",
  "hi": "Hello! How can I assist you with your job search?",
  "job": "I can help you find jobs that match your skills. Would you like to see some recommendations?",
  "recommend": "I can recommend jobs based on your profile. Check out the recommended jobs section!",
  "application": "You can track your job applications in the applications section.",
  "help": "I can help you with finding jobs, tracking applications, and getting career advice. What do you need help with?",
  "career": "I can provide career advice based on your profile and job market trends.",
  "default": "I'm here to help with your job search. You can ask me about jobs, applications, or career advice."
};

// Get chat history for a user
export const getChatHistory = async (req, res) => {
  try {
    const chats = await Chat.find({ userId: req.userData._id }).sort({ timestamp: 1 });
    res.status(200).json(chats);
  } catch (error) {
    res.status(500).json({ message: "Error fetching chat history", error: error.message });
  }
};

// Send a message to the chatbot
export const sendMessage = async (req, res) => {
  try {
    const { message } = req.body;
    const userId = req.userData._id;

    // Generate a response based on the message
    const lowerMessage = message.toLowerCase();
    let response = chatbotResponses.default;

    // Check for keywords in the message
    for (const [key, value] of Object.entries(chatbotResponses)) {
      if (lowerMessage.includes(key)) {
        response = value;
        break;
      }
    }

    // Save the chat to the database
    const chat = new Chat({
      userId,
      message,
      response
    });

    await chat.save();

    res.status(200).json({
      message,
      response
    });
  } catch (error) {
    res.status(500).json({ message: "Error processing message", error: error.message });
  }
};