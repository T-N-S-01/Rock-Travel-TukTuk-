import React, { useState } from 'react';

const WHATSAPP_NUMBER = '+94771234567';
const DEFAULT_MESSAGE = 'Hi Rock Travel team, I would love to plan a tuk-tuk experience!';

const WhatsAppButton = () => {
  const [isPadOpen, setIsPadOpen] = useState(false);
  const [message, setMessage] = useState(DEFAULT_MESSAGE);

  const sanitizedNumber = WHATSAPP_NUMBER.replace(/[^\d]/g, '');
  const waLink = `https://wa.me/${sanitizedNumber}?text=${encodeURIComponent(message)}`;

  const handleTogglePad = () => {
    setIsPadOpen((prev) => !prev);
  };

  const handleDoubleTap = () => {
    window.open(`https://wa.me/${sanitizedNumber}`, '_blank');
  };

  return (
    <div className={`whatsapp-fab ${isPadOpen ? 'open' : ''}`}>
      <button
        type="button"
        className="whatsapp-trigger"
        onClick={handleTogglePad}
        onDoubleClick={handleDoubleTap}
        aria-expanded={isPadOpen}
        aria-controls="whatsapp-pad"
        aria-label="Toggle WhatsApp chat"
      >
        <span className="icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" role="img" focusable="false">
            <path d="M12 2a9 9 0 0 0-9 9c0 1.6.42 3.14 1.23 4.51L3 22l6.06-1.92A9.94 9.94 0 0 0 12 20a9 9 0 0 0 0-18Zm5.25 12.44c-.2.56-1.17 1.09-1.62 1.16-.42.07-.96.1-1.58-.1-.36-.12-.83-.26-1.43-.52-2.51-1.09-4.14-3.63-4.27-3.8-.13-.17-1.02-1.36-1.02-2.6 0-1.24.64-1.85.86-2.11.22-.26.5-.32.67-.32.17 0 .34 0 .49.01.16.01.37-.06.58.44.21.5.71 1.79.77 1.92.06.13.1.28.02.45-.08.17-.12.28-.25.42-.12.14-.27.32-.38.43-.12.13-.26.26-.11.51.15.25.63 1.07 1.36 1.73.93.85 1.72 1.12 1.97 1.24.25.12.39.11.54-.06.15-.17.62-.73.78-.98.17-.25.33-.21.55-.12.22.09 1.44.69 1.69.81.25.12.41.19.47.29.06.1.06.62-.14 1.18Z" fill="currentColor" />
          </svg>
        </span>
      </button>

      {isPadOpen && (
        <div className="whatsapp-pad" id="whatsapp-pad">
          <p className="pad-title">Send a WhatsApp message</p>
          <p className="pad-subtitle">Single tap to edit the text. Double tap the button to jump straight into WhatsApp.</p>
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            className="pad-textarea"
            rows={3}
          ></textarea>
          <a className="btn btn-success pad-send" href={waLink} target="_blank" rel="noopener noreferrer">
            Send via WhatsApp
          </a>
        </div>
      )}
    </div>
  );
};

export default WhatsAppButton;
