// Número de WhatsApp configurado
const WHATSAPP_NUMBER = "5598981870409";

document.getElementById("leadForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();

  if (name.length < 2 || !message) return;

  const text = `Olá! Meu nome é ${name}. Tenho interesse em: ${service}.\n\nMinha necessidade: ${message}`;

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
    "_blank",
    "noopener"
  );
});