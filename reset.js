document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('resetForm');
  const user = document.getElementById('user');
  const newPass = document.getElementById('newPassword');
  const confirmPass = document.getElementById('confirmPassword');
  const msg = document.getElementById('resetMessage');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!msg) return;

    if (!user.value.trim() || !newPass.value || !confirmPass.value) {
      msg.textContent = 'Preencha todos os campos.';
      msg.style.color = '#c0392b';
      return;
    }

    if (newPass.value !== confirmPass.value) {
      msg.textContent = 'As senhas não coincidem.';
      msg.style.color = '#c0392b';
      confirmPass.focus();
      return;
    }

    form.reset();
    msg.textContent = 'Senha redefinida com sucesso';
    msg.style.color = '#28a745';

    setTimeout(() => window.location.href = 'index.html', 2000);
  });
});