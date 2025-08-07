import React from 'react';

const WhatsAppButton = ({ phone = '919999999999', message = 'Hello, I need help!' }) => {
  const handleClick = () => {
    const encodedMsg = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${phone}?text=${encodedMsg}`;
    window.open(whatsappURL, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 bg-green-500 hover:bg-green-600 rounded-full p-3 shadow-lg transition-all group"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="28"
        height="28"
        viewBox="0 0 32 32"
        className="fill-white group-hover:scale-105 transition-transform"
      >
        <path d="M19.11 17.69c-.29-.15-1.71-.84-1.97-.94-.26-.1-.45-.15-.64.15s-.74.94-.91 1.13c-.17.19-.34.21-.63.06s-1.23-.45-2.34-1.43c-.86-.77-1.44-1.72-1.61-2-.17-.29-.02-.44.13-.58.13-.13.29-.34.43-.51.15-.17.19-.29.3-.49.1-.19.05-.36-.03-.51-.08-.15-.64-1.55-.88-2.13-.23-.56-.47-.48-.64-.49h-.55c-.19 0-.5.07-.76.36s-1 1-.97 2.43c.03 1.43.97 2.81 1.11 3 .13.19 1.91 2.94 4.63 4.13 2.72 1.19 2.72.79 3.21.75.5-.04 1.59-.65 1.82-1.28.23-.64.23-1.18.16-1.28-.06-.11-.26-.17-.55-.31M16 2.93c-7.27 0-13.15 5.89-13.15 13.16 0 2.32.6 4.59 1.75 6.58L2.9 29.07l6.6-1.73c1.92 1.04 4.09 1.6 6.3 1.6h.01c7.27 0 13.15-5.89 13.15-13.15 0-3.51-1.37-6.8-3.85-9.28A13.11 13.11 0 0 0 16 2.93zm0 24.27c-1.91 0-3.79-.51-5.43-1.47l-.39-.23-3.91 1.03 1.04-3.81-.25-.39a10.95 10.95 0 0 1-1.66-5.81c0-6.05 4.92-10.97 10.97-10.97 2.93 0 5.69 1.14 7.76 3.21a10.9 10.9 0 0 1 3.21 7.76c0 6.05-4.92 10.97-10.97 10.97z" />
      </svg>
    </button>
  );
};

export default WhatsAppButton;
