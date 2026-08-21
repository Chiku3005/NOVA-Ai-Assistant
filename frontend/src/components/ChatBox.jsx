import ChatMessage from "./ChatMessage";

function ChatBox() {
  return (
    <div className="chat-box">
      <ChatMessage
        sender="bot"
        text="Hello Chiku! 👋 I am NOVA. How can I help you today?"
      />

      <ChatMessage
        sender="user"
        text="Hi NOVA!"
      />
    </div>
  );
}

export default ChatBox;