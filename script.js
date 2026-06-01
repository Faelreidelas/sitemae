document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. MENU RESPONSIVO (MOBILE)
    // ==========================================
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Abre e fecha o menu ao clicar no ícone de hambúrguer
    if (mobileMenu && navMenu) {
        mobileMenu.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            
            // Animação visual opcional para o botão hambúrguer (X)
            mobileMenu.classList.toggle('toggle-active');
        });
    }

    // Fecha o menu automaticamente ao clicar em qualquer link (para rolar até a seção)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('open')) {
                navMenu.classList.remove('open');
                mobileMenu.classList.remove('toggle-active');
            }
        });
    });


    // ==========================================
    // 2. EFEITO SANFONA DO FAQ (ACCORDION)
    // ==========================================
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            const faqAnswer = this.nextElementSibling;

            // Se o item clicado já estiver ativo, apenas fecha ele
            if (faqItem.classList.contains('active')) {
                faqItem.classList.remove('active');
                faqAnswer.style.maxHeight = null;
            } else {
                // Opcional: Fecha todos os outros FAQs abertos antes de abrir o novo (estilo sanfona pura)
                document.querySelectorAll('.faq-item').forEach(item => {
                    item.classList.remove('active');
                    if (item.querySelector('.faq-answer')) {
                        item.querySelector('.faq-answer').style.maxHeight = null;
                    }
                });

                // Ativa o item atual e calcula a altura exata do texto para abrir com transição suave
                faqItem.classList.add('active');
                faqAnswer.style.maxHeight = faqAnswer.scrollHeight + "px";
            }
        });
    });

});
// Lógica para ampliar as imagens ao clicar
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('modal-img');
    
    // Seleciona todas as imagens das seções (Hero, Currículo e Gala)
    const imagensAmpliaveis = document.querySelectorAll('.hero-img img, .curriculo-img img, .gala-img img');
    
    // Adiciona o cursor de "lupa" para o usuário saber que pode clicar
    imagensAmpliaveis.forEach(img => {
        img.style.cursor = 'zoom-in';
        
        img.addEventListener('click', () => {
            modal.style.display = 'flex';
            modalImg.src = img.src;
        });
    });
    
    // Fecha o visualizador ao clicar em qualquer lugar do fundo ou no 'X'
    modal.addEventListener('click', () => {
        modal.style.display = 'none';
        modalImg.src = '';
    });
});

// Mantém aqui a sua lógica anterior do menu mobile (se houver)
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenu && navMenu) {
    mobileMenu.addEventListener('click', () => {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
    });
}