// Aguarda o carregamento completo do DOM antes de executar o código
document.addEventListener('DOMContentLoaded', function () {

    // Seleciona todos os elementos que possuem a classe responsável por alternar a visibilidade da senha
    const togglePasswordIcons = document.querySelectorAll('.togglePassword');

    // Percorre cada ícone encontrado
    togglePasswordIcons.forEach(icon => {

        // Adiciona o evento de clique ao ícone
        icon.addEventListener('click', function (e) {

            // Captura o ID do input alvo através do atributo 'data-target'
            const targetId = this.getAttribute('data-target');

            // Encontra o campo de senha correspondente
            const passwordInput = document.getElementById(targetId);

            // Verifica se o campo existe
            if (passwordInput) {

                // Alterna o tipo do input entre 'password' e 'text' para mostrar ou esconder a senha
                const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
                passwordInput.setAttribute('type', type);
                
                // Alterna as classes do ícone para mudar entre olho aberto e olho fechado
                this.classList.toggle('fa-eye-slash');
                this.classList.toggle('fa-eye');
            }
        });
    });
});
