// Troque pelo número real: código do país + DDD + número, sem espaços ou símbolos.
const WHATSAPP_NUMBER = "5500000000000";
document.getElementById("leadForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();
  if (name.length < 2 || !message) return;
  const text = `Olá! Meu nome é ${name}. Tenho interesse em: ${service}.\n\nMinha necessidade: ${message}`;
  if (WHATSAPP_NUMBER === "5500000000000") {
    alert("Demonstração: configure seu número real no arquivo script.js para ativar o redirecionamento ao WhatsApp.\n\nMensagem gerada:\n" + text);
    return;
  }
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});