import { useState } from "react";

function Message() {
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(message);
    setMessage("");
  };

  return (
    <div>
      <h1>Message</h1>
      <form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>
        <textarea
          rows={4}
          style={{ width: "100%", padding: "8px" }}
          placeholder="Nhập tin nhắn của bạn..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button type="submit" style={{ marginTop: "8px", padding: "8px 16px" }}>
          Gửi
        </button>
      </form>

      {submitted && (
        <div style={{ marginTop: "16px" }}>
          <h3>Tin nhắn đã gửi:</h3>
          <p>{submitted}</p>
        </div>
      )}
    </div>
  );
}

export default Message;
