import { useEffect } from "react";

const ChatBot = () => {
  useEffect(() => {
    // Check if the Chatbase script already exists
    if (!document.getElementById("4iOTf_PUbSU3fFH1X1EQM")) {
      const script = document.createElement("script");
      script.src = "https://www.chatbase.co/embed.min.js";
      script.id = "4iOTf_PUbSU3fFH1X1EQM";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return null; // No need to return any JSX, script runs in the background
};

export default ChatBot;
