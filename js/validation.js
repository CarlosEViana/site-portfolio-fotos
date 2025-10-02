// --- PASSO 1: SELECIONAR OS ELEMENTOS DO HTML ---

// Guardamos em "caixinhas" (constantes) os elementos com os quais vamos interagir.
const form = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

// --- PASSO 2: FUNÇÕES AUXILIARES ---

// Função para mostrar uma mensagem de erro
function showError(input, message) {
    // Encontra o elemento 'div' de erro que é "irmão" do input
    const errorDiv = input.nextElementSibling; 
    errorDiv.innerText = message; // Adiciona a mensagem de erro no texto da div
    input.classList.add('error'); // Adiciona a classe CSS de erro no input
}

// Função para limpar a mensagem de erro
function clearError(input) {
    const errorDiv = input.nextElementSibling;
    errorDiv.innerText = ''; // Limpa o texto da mensagem
    input.classList.remove('error'); // Remove a classe CSS de erro do input
}

// Função para validar se o texto parece um e-mail
function validateEmail(email) {
    // Esta é uma "Expressão Regular" (Regex), um mini-programa para encontrar padrões em textos.
    // É a forma padrão e mais segura de validar e-mails.
    const regex = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return regex.test(String(email).toLowerCase());
}

// --- PASSO 3: O EVENTO DE SUBMISSÃO DO FORMULÁRIO ---

// Adicionamos um "ouvinte" que fica esperando o formulário ser enviado.
form.addEventListener('submit', function(event) {
    // 1. Impede o comportamento padrão do formulário (que é recarregar a página)
    event.preventDefault();

    // 2. Limpa todos os erros antigos antes de validar novamente
    clearError(nameInput);
    clearError(emailInput);
    clearError(messageInput);

    // 3. Valida cada campo
    let isValid = true; // Começamos assumindo que o formulário é válido

    // Validação do Nome
    if (nameInput.value.trim() === '') {
        showError(nameInput, 'O campo nome é obrigatório.');
        isValid = false; // Se entrar aqui, o formulário se torna inválido
    }

    // Validação do E-mail
    if (emailInput.value.trim() === '') {
        showError(emailInput, 'O campo e-mail é obrigatório.');
        isValid = false;
    } else if (!validateEmail(emailInput.value.trim())) {
        showError(emailInput, 'Por favor, insira um e-mail válido.');
        isValid = false;
    }
    
    // Validação da Mensagem
    if (messageInput.value.trim().length < 10) {
        showError(messageInput, 'A mensagem deve ter pelo menos 10 caracteres.');
        isValid = false;
    }

    // 4. Se, depois de todas as validações, o formulário continuar válido...
    if (isValid) {
        // ...nós mostramos uma mensagem de sucesso!
        form.innerHTML = `<div class="success-message">Obrigado pelo seu contato! Mensagem enviada com sucesso.</div>`;
        // Em um projeto real, aqui é onde o código enviaria os dados para um servidor.
    }
});