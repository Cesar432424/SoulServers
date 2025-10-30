document.addEventListener('DOMContentLoaded', () => {
  // Año dinámico
  document.getElementById('year').textContent = new Date().getFullYear();

  // Menú móvil
  const navToggle = document.getElementById('navToggle');
  const nav = document.querySelector('.nav');
  navToggle.addEventListener('click', () => nav.classList.toggle('open'));

  // Envío del formulario simulado
  const sendBtn = document.getElementById('sendMsg');
  sendBtn.addEventListener('click', () => {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      alert('Por favor, completa todos los campos.');
      return;
    }

    alert('Mensaje enviado (simulado). ¡Gracias por contactarnos!');
    document.getElementById('contactForm').reset();
  });

  // Redirección a Discord desde cualquier botón "Unirse"
  const discordLinks = document.querySelectorAll('.btn-join, .btn-primary, .btn-ghost');
  discordLinks.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.open('https://discord.gg/BJNXExfpvE', '_blank');
    });
  });
});
