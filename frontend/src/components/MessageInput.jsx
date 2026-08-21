import { useState } from "react";

function MessageInput() {
    const [message, setMessage] = useState("");

    return (
        <div className="input-area">
            <input
                type="text"
                placeholder="Type your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
            />

            <button
                onClick={() => console.log(message)}
            >
                Send
            </button>
        </div>
    );
}

export default MessageInput;