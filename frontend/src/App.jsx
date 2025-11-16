import React, { useState, useEffect } from "react";
import io from "socket.io-client";
import { nanoid } from "nanoid";

import "./App.css";

const socket = io.connect("http://localhost:9000");
let user_id = nanoid(9);

function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.on("chat", (data) => {
      setMessages((prev) => [...prev, data]);
      console.log(data);
    });
  }, []);

  const sendChat = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    socket.emit("chat", { message, user_id });
    setMessage("");
  };

  return (
    <div className="box">
      <h1>Socket.io Learning App</h1>

      <form onSubmit={sendChat}>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type something..."
        />
        <button type="submit">Send</button>
      </form>

      <div className="messages">
        {messages.map((msg, i) => (
          <p key={i}>
            <strong className="nano">{msg.user_id}: </strong> {msg.message}
          </p>
        ))}
      </div>
    </div>
  );
}

export default App;
