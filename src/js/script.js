initHamburger();
initSmoothScroll();
initLoadingAnimation();

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            if (entry.target.classList.contains('france-photo-list')) {
                const items = entry.target.querySelectorAll('li');
                items.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('visible');
                    }, index * 100);
                });
            }
        }
    });
}, observerOptions);

const elementsToAnimate = document.querySelectorAll(
    '.knowing-intro-text, .knowing-culture-text, .knowing-story-text, .knowing-scenery-text, .knowing-actually-text, .france-photo-list'
);

elementsToAnimate.forEach(el => observer.observe(el));

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const mainImage = document.querySelector('.france-main-image img');
    
    if (mainImage) {
        mainImage.style.transform = `translateY(${scrolled * 0.1}px)`;
    }
});

const photoCards = document.querySelectorAll('.france-photo-list li');
photoCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.zIndex = '10';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.zIndex = '1';
    });
});

const mainText = document.querySelector('.france-main-text h1');
if (mainText) {
    const text = mainText.textContent;
    mainText.textContent = '';
    let i = 0;
    
    function typeWriter() {
        if (i < text.length) {
            mainText.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    }
    
    setTimeout(typeWriter, 1000);
}