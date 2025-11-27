document.addEventListener('DOMContentLoaded', function() {
    const botao = document.getElementById('meubotao');
    if (botao) { // Boa prática: verificar se o elemento existe
        botao.addEventListener('click', botaoClicado);
    } else {
        console.error('Elemento com ID "meuBotao" não encontrado!');
    }
});

function botaoClicado() {
    let user = document.getElementById('user').value;
    let password = document.getElementById('password').value;
    if(user === '') {
        alert('Por favor, preencha o campo de usuário.');
    }
    else if (password === '') {
        alert('Por favor, preencha o campo de senha.');
    }
    else if (user === 'admin' && password === 'admin') {
        window.location.href = 'home.html';
    }
    else {
        alert('criie sua conta ou recupere sua senha');
    }
}
