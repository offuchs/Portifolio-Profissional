/* ARQUIVO: js/script.js */

// Versão corrigida - espera o HTML carregar primeiro
document.addEventListener('DOMContentLoaded', function() {
    
    // Pega o formulário pelo ID
    const formLogin = document.getElementById('formLogin');
    
    // Só continua se o formulário existir nesta página
    if (formLogin) {
        // Adiciona um "ouvinte" que fica esperando o usuário clicar em "Entrar"
        formLogin.addEventListener('submit', function(event) {
            // Impede que a página recarregue automaticamente
            event.preventDefault();

            // Capturando os valores digitados pelo usuário
            var usuario = document.getElementById('usuario').value;
            var senha = document.getElementById('senha').value;
            var categoria = document.getElementById('categoria').value;
            
            // Capturando a div onde a mensagem vai aparecer
            var divMensagem = document.getElementById('mensagem-alerta');

            // 1ª Validação: Verifica se os campos estão em branco
            if (usuario === "" || senha === "" || categoria === "") {
                divMensagem.style.color = "red";
                divMensagem.innerText = "Erro: Todos os campos devem ser preenchidos obrigatoriamente!";
                return false; 
            }

            // 2ª Validação: Regra de tamanho da senha
            if (senha.length < 6) {
                divMensagem.style.color = "red";
                divMensagem.innerText = "Erro: A senha deve conter pelo menos 6 caracteres.";
                return false; 
            }

            // Se passou por tudo, exibe a mensagem de sucesso
            divMensagem.style.color = "green";
            divMensagem.innerText = "Formulário Validado com Sucesso!";
            
            // Aguarda 2 segundos e depois redireciona para a página inicial
            setTimeout(function() {
                window.location.href = "index.html"; 
            }, 2000);
            
            return true;
        });
    }
});

/**
 * GERENCIAMENTO DE ÁUDIO NO RODAPÉ
 * Seleciona o elemento de áudio fixo para controle via script.
 * Se necessário, poderíamos salvar o tempo atual do áudio no localStorage
 * para que ele não reiniciasse ao navegar entre as páginas.
 */
const playerAudio = document.getElementById('audio-portfolio');

if (playerAudio) {
    playerAudio.onplay = () => {
        console.log("O usuário iniciou a reprodução do áudio do portfólio.");
    };
}