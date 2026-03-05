// ========== MENU MOBILE E DESTAQUE AO SCROLL/CLIQUE ==========
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.querySelector('.header');
    const sections = document.querySelectorAll('section[id]');

    // ===== FUNÇÃO PARA ATIVAR LINK =====
    function setActiveLink(linkElement) {
        navLinks.forEach(link => link.classList.remove('active'));
        linkElement.classList.add('active');
    }

    // ===== SCROLL SUAVE AO CLICAR =====
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                setActiveLink(this);
            } else {
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const headerHeight = header.offsetHeight;
                    const targetPosition = targetSection.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    setActiveLink(this);
                }
            }
            
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // ===== ATUALIZAR LINK ATIVO BASEADO NO SCROLL =====
    function updateActiveLinkOnScroll() {
        const scrollPosition = window.scrollY;
        const headerHeight = header.offsetHeight;
        const offset = 100;
        let currentSection = null;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - headerHeight - offset;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                currentSection = section.getAttribute('id');
            }
        });
        
        if (scrollPosition < 100) {
            const homeLink = document.querySelector('.nav-link[href="#home"]');
            if (homeLink) setActiveLink(homeLink);
        } 
        else if (currentSection) {
            const activeLink = document.querySelector(`.nav-link[href="#${currentSection}"]`);
            if (activeLink) setActiveLink(activeLink);
        }
    }

    // ===== CLIQUE NO HAMBURGER (menu mobile) =====
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
    }

    // ===== FECHAR MENU AO CLICAR FORA =====
    document.addEventListener('click', function(event) {
        if (navMenu && hamburger && 
            !hamburger.contains(event.target) && 
            !navMenu.contains(event.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // ===== SCROLL EVENT =====
    window.addEventListener('scroll', () => {
        updateActiveLinkOnScroll();
    });

    // ===== EXECUTAR NO CARREGAMENTO DA PÁGINA =====
    updateActiveLinkOnScroll();

    // ===== ATUALIZAR SE O HASH NA URL MUDAR =====
    window.addEventListener('hashchange', function() {
        setTimeout(updateActiveLinkOnScroll, 100);
    });

    // ===== REDIMENSIONAMENTO DA TELA =====
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // ===== PREVENIR COMPORTAMENTO PADRÃO DE ÂNCORAS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.classList.contains('nav-link')) {
                e.preventDefault();
            }
        });
    });
});