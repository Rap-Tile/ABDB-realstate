import React from "react";
import PropTypes from "prop-types";

const WhatsAppButton = ({ message }) => {
  const phoneNumber = "919211313566"; // <-- Apna WhatsApp number (country code ke saath)
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  if (!message) {
    console.warn("⚠️ WhatsAppButton: No message provided! Please pass a message prop.");
    return null; // Agar message nahi diya to button render hi nahi hoga
  }

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-50"
    >
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
        alt="WhatsApp"
        className="w-14 h-14 rounded-full shadow-lg hover:scale-110 transition-transform"
      />
    </a>
  );
};

WhatsAppButton.propTypes = {
  message: PropTypes.string.isRequired,
};

export default WhatsAppButton;
