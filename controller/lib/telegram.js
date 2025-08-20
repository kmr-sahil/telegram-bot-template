// controller/lib/telegram.js
const { axiosInstance } = require("./axios");

function sendMessage(messageObj, messageText) {
  return axiosInstance.get("sendMessage", {
    chat_id: messageObj.chat.id,
    text: messageText,
  });
}

function handleMessage(messageObj) {
  //const chatId = messageObj.chat.id;
  const messageText = messageObj.text || "";

  if (messageText.charAt(0) === "/") {
    const command = messageText.substring(1);
    switch (command) {
      case "start":
        return sendMessage(
          messageObj,
          "Welcome to the bot! Type /help for commands."
        );
      case "help":
        return sendMessage(messageObj, "Available commands: /start, /help");
      default:
        return sendMessage(messageObj, `Unknown command: ${command}`);
    }
  } else {
    return sendMessage(messageObj, `You said: ${messageText}`);
  }
}

module.exports = { sendMessage, handleMessage };
