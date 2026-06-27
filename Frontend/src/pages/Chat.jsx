import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../utils/api";
import socket from "../utils/socket";
import { useAuth } from "../context/AuthContext";

function formatTime(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function Chat() {
  const { peerId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [peer, setPeer] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [peerTyping, setPeerTyping] = useState(false);
  const bottomRef = useRef();
  const typingTimeout = useRef();

  const roomId = [user._id, peerId].sort().join("_");

  useEffect(() => {
    // Load peer info and chat history
    Promise.all([
      api.get(`/api/users/${peerId}`),
      api.get(`/api/messages/${roomId}`),
    ]).then(([peerRes, msgRes]) => {
      setPeer(peerRes.data.user);
      setMessages(msgRes.data.messages);
    }).catch(() => { toast.error("Failed to load chat"); navigate("/home"); });

    // Socket setup
    socket.emit("user_connected", user._id);
    socket.emit("join_room", roomId);

    socket.on("receive_message", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    socket.on("user_typing", () => setPeerTyping(true));
    socket.on("user_stop_typing", () => setPeerTyping(false));

    return () => {
      socket.off("receive_message");
      socket.off("user_typing");
      socket.off("user_stop_typing");
    };
  }, [peerId, roomId]);

  // Auto scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, peerTyping]);

  const sendMessage = () => {
    if (!input.trim()) return;
    socket.emit("send_message", {
      roomId,
      message: input.trim(),
      senderId: user._id,
      receiverId: peerId,
    });
    setInput("");
    socket.emit("stop_typing", { roomId });
  };

  const handleInputChange = (e) => {
    setInput(e.target.value);
    if (!typing) {
      socket.emit("typing", { roomId, userId: user._id });
      setTyping(true);
    }
    clearTimeout(typingTimeout.current);
    typingTimeout.current = setTimeout(() => {
      socket.emit("stop_typing", { roomId });
      setTyping(false);
    }, 1500);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="chat-container">
      {/* Header */}
      <div style={{ padding: "0.75rem 1rem", borderBottom: "0.5px solid #E0DED5", background: "#fff", display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <button onClick={() => navigate(-1)} style={{ background: "none", border: "none", fontSize: "1.25rem", cursor: "pointer", color: "#1B3A5C" }}>←</button>
        {peer && (
          <>
            <img
              src={peer.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(peer.name)}&background=1B3A5C&color=fff`}
              className="avatar-sm"
              alt={peer.name}
            />
            <div>
              <div style={{ fontWeight: 600, fontSize: "0.95rem" }}>{peer.name}</div>
              {peerTyping && <div style={{ fontSize: "0.75rem", color: "#0F6E56" }}>typing...</div>}
            </div>
          </>
        )}
      </div>

      {/* Messages */}
      <div className="chat-messages">
        {messages.length === 0 && (
          <div style={{ textAlign: "center", color: "#aaa", padding: "2rem", fontSize: "0.9rem" }}>
            No messages yet. Say hello! 👋
          </div>
        )}
        {messages.map((msg, i) => {
          const isMe = (msg.sender?._id || msg.sender) === user._id;
          return (
            <div key={msg._id || i} style={{ display: "flex", flexDirection: "column", alignItems: isMe ? "flex-end" : "flex-start" }}>
              {!isMe && (
                <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", marginBottom: "2px" }}>
                  <img src={msg.sender?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(msg.sender?.name || "")}&background=1B3A5C&color=fff`} style={{ width: 20, height: 20, borderRadius: "50%", objectFit: "cover" }} alt="" />
                  <span style={{ fontSize: "0.72rem", color: "#888" }}>{msg.sender?.name}</span>
                </div>
              )}
              <div className={`chat-bubble ${isMe ? "mine" : "theirs"}`}>
                {msg.content}
                <div className="chat-time" style={{ textAlign: isMe ? "right" : "left" }}>
                  {formatTime(msg.createdAt)}
                </div>
              </div>
            </div>
          );
        })}
        {peerTyping && (
          <div style={{ alignSelf: "flex-start", color: "#888", fontSize: "0.8rem", fontStyle: "italic" }}>
            {peer?.name} is typing...
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="chat-input-row">
        <input
          className="chat-input"
          placeholder="Type a message..."
          value={input}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
        />
        <button className="btn-navy" onClick={sendMessage} disabled={!input.trim()}>Send</button>
      </div>
    </div>
  );
}
