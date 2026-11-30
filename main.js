/* =========================================
   1. MENU RESPONSIVO
========================================= */

// Seleciona o botão e o menu de navegação
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');

// Verifica se os elementos existem
if (toggle && nav) {

    // Evento de clique no botão
    toggle.addEventListener('click', () => {

        // Abre ou fecha o menu
        const isOpen = nav.classList.toggle('open');

        // Atualiza o estado de acessibilidade
        toggle.setAttribute('aria-expanded', String(isOpen));

        // Altera o ícone do botão
        toggle.textContent = isOpen ? '✕' : '☰';

    });

}


/* =========================================
   2. IDENTIFICAÇÃO DA PÁGINA ATUAL
========================================= */

// Identifica o nome do arquivo aberto
const currentPage = location.pathname.split('/').pop() || 'index.html';

// Seleciona os links do menu
document.querySelectorAll('nav a[data-page]').forEach(link => {

    // Verifica se o link corresponde à página atual
    if (link.dataset.page === currentPage) {

        // Adiciona a classe de página ativa
        link.classList.add('active');

    }

});


/* =========================================
   3. FORMULÁRIO DE CONTATO
========================================= */

// Seleciona o formulário
const contactForm = document.querySelector('#contact-form');

// Verifica se o formulário existe
if (contactForm) {

    // Evento de envio do formulário
    contactForm.addEventListener('submit', event => {

        // Impede o envio tradicional
        event.preventDefault();

        // Verifica se os campos são válidos
        if (!contactForm.reportValidity()) return;

        // Exibe uma mensagem de confirmação
        document.querySelector('#form-feedback').textContent =
            'Formulário preenchido! Esta versão é demonstrativa e não envia os dados.';

        // Limpa os campos do formulário
        contactForm.reset();

    });

}