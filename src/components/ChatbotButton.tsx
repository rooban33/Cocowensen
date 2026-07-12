import { MessageCircle } from "lucide-react";

const ChatbotButton = () => (
  <button
    onClick={() => console.log("Chatbot placeholder - integrate later")}
    className="fixed left-5 bottom-5 z-50 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-organic flex items-center justify-center animate-bounce-gentle hover:scale-110 transition-transform"
    aria-label="Open chat"
  >
    <MessageCircle size={24} />
  </button>
);

export default ChatbotButton;
