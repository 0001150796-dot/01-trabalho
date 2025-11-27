document.addEventListener('DOMContentLoaded', function() {
    const botao = document.getElementById('meubotao');
    const userInput = document.getElementById('user');
    const passInput = document.getElementById('password');

    if (!botao || !userInput || !passInput) {
        console.error('Elementos "meubotao", "user" ou "password" não encontrados no HTML.');
        return;
    }

    botao.addEventListener('click', function(e) {
        e.preventDefault();
        const user = userInput.value.trim();
        const password = passInput.value;

        if (user === '') {
            alert('Por favor, digite seu nome de usuário.');
            userInput.focus();
            return;
        }

        if (password === '') {
            alert('Por favor, digite sua senha.');
            passInput.focus();
            return;
        }

    
        alert('Conta criada com sucesso');
        setTimeout(() => location.href = 'index.html', 800);
    });
});
