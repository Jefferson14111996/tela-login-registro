// Aguarda todo o DOM ser carregado antes de executar o script
document.addEventListener('DOMContentLoaded', function () {

    // Seleciona o ícone que será clicado para mostrar/ocultar a senha
    const togglePassword = document.getElementById('togglePassword');

    // Seleciona o campo de senha que terá seu tipo alterado
    const passwordInput = document.getElementById('password');

    // Adiciona um evento de clique ao ícone
    togglePassword.addEventListener('click', function (e) {

        // Verifica o tipo atual do input: se for 'password', muda para 'text',
        // se for 'text', muda de volta para 'password'
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';

        // Aplica o novo tipo ao input
        passwordInput.setAttribute('type', type);
        
        // Alterna a classe do ícone para mudar entre olho aberto e fechado
        this.classList.toggle('fa-eye-slash');
        this.classList.toggle('fa-eye');
    });

    
});
