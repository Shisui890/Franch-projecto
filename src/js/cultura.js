initHamburger();
initTabs();
initSmoothScroll();
initLoadingAnimation();
initChatbot();

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            if (entry.target.classList.contains('grafico-barras')) {
                const barras = entry.target.querySelectorAll('.barra-visual');
                barras.forEach((barra, index) => {
                    const width = barra.style.width;
                    barra.style.width = '0%';
                    setTimeout(() => {
                        barra.style.width = width;
                    }, index * 200);
                });
            }
        }
    });
}, observerOptions);

const elementsToAnimate = document.querySelectorAll(
    '.intro-card, .arte-card, .matematica-card, .gastronomia-card, .moda-card, .literatura-card, .mc-card, .estatistica-box, .curiosidade-card, .conclusao-point, .grafico-barras, .timeline'
);

elementsToAnimate.forEach(el => observer.observe(el));

const cards = document.querySelectorAll('.intro-card, .arte-card, .matematica-card, .gastronomia-card, .mc-card, .estatistica-box, .conclusao-point');
cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

const tabelas = document.querySelectorAll('.stats-table, .dados-table');
tabelas.forEach(tabela => {
    tabela.style.opacity = '0';
    tabela.style.transform = 'translateY(30px)';
    
    const tabelaObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                tabelaObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    tabelaObserver.observe(tabela);
});

window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    const mainElements = document.querySelectorAll('.intro-container, .arte-container, .matematica-arte-container, .gastronomia-container, .moda-container, .literatura-container, .musica-cinema-container, .estatistica-container, .dados-container, .curiosidades-container, .conclusao-container');
    mainElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 200 + (index * 150));
    });
});

window.addEventListener('scroll', () => {
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        const scrolled = window.pageYOffset;
        heroSection.style.backgroundPositionY = scrolled * 0.5 + 'px';
    }
});

const pontosGrafico = document.querySelectorAll('.ponto');
pontosGrafico.forEach((ponto, index) => {
    ponto.style.opacity = '0';
    ponto.style.transform = 'translate(-50%, -50%) scale(0)';
    
    const pontoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translate(-50%, -50%) scale(1)';
                }, index * 200);
                pontoObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    pontoObserver.observe(ponto);
});

const heroTitle = document.querySelector('.hero-content h1');
if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    
    let i = 0;
    function typeWriter() {
        if (i < text.length) {
            heroTitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    }
    
    setTimeout(typeWriter, 500);
}

const timelineItems = document.querySelectorAll('.timeline-item');
timelineItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-30px)';
    
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 300);
                timelineObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    timelineObserver.observe(item);
});

const resultados = document.querySelectorAll('.resultado');
resultados.forEach(resultado => {
    const finalValue = resultado.textContent;
    const numericValue = parseFloat(finalValue.replace(/[^0-9.]/g, ''));
    
    const resultadoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                let current = 0;
                const increment = numericValue / 50;
                const duration = 1000;
                const stepTime = duration / 50;
                
                const counter = setInterval(() => {
                    current += increment;
                    if (current >= numericValue) {
                        entry.target.textContent = finalValue;
                        clearInterval(counter);
                    } else {
                        entry.target.textContent = current.toFixed(1) + ' milhões';
                    }
                }, stepTime);
                
                resultadoObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    resultadoObserver.observe(resultado);
});