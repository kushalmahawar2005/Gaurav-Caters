const whatsAppContact = {
  number: "919413135491",
  message: "Hello Gaurav Caters! I would like to enquire about your catering services.",
};

export function whatsAppUrl(message = whatsAppContact.message) {
  return `https://wa.me/${whatsAppContact.number}?text=${encodeURIComponent(message)}`;
}

export default function FloatingWhatsApp() {
  return (
    <a
      className="floating-whatsapp"
      href={whatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Gaurav Caters on WhatsApp"
    >
      <img src="/assets/whatsapp.svg" width="28" height="28" alt="" />
      <span>Chat with us</span>
      <svg className="floating-whatsapp-arrow" aria-hidden="true"><use href="#arrow" /></svg>
    </a>
  );
}
