import { useState } from "react";
import "./Contacts.css";

function Contacts() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.message
    ) {
      setStatus("Please fill in all fields.");
      return;
    }

    if (!formData.email.includes("@")) {
      setStatus("Please enter a valid email.");
      return;
    }

    setStatus("✅ Message sent successfully!");

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <section id="contact-form" className="contacts-section">
      <div className="contacts-container">
        <h2>Get In Touch</h2>

        <p className="contacts-text">
          Have a project in mind or want to collaborate?
          Feel free to send me a message.
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>

            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Email</label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Message</label>

            <textarea
              rows="6"
              name="message"
              placeholder="Write your message..."
              value={formData.message}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="send-btn">
            Send Message
          </button>

          {status && <p className="status">{status}</p>}
        </form>
      </div>
    </section>
  );
}

export default Contacts;