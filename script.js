
document.addEventListener('DOMContentLoaded', function() {
    const floatingHearts = document.querySelector('.floating-hearts');
    const heartCount = 12;
    
    for (let i = 0; i < heartCount; i++) {
        createFloatingHeart(floatingHearts);
    }
    
    function createFloatingHeart(container) {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.innerHTML = '💖';
        

        const left = Math.random() * 100;
        heart.style.left = `${left}%`;
        

        const size = Math.random() * 1.2 + 0.8;
        heart.style.fontSize = `${size}rem`;
        

        const duration = Math.random() * 15 + 10;
        heart.style.animationDuration = `${duration}s`;
        

        const delay = Math.random() * 5;
        heart.style.animationDelay = `${delay}s`;
        
        container.appendChild(heart);
        

        setTimeout(() => {
            heart.remove();
            createFloatingHeart(container);
        }, (duration + delay) * 1000);
    }
    

    const title = document.querySelector('h1');
    const originalText = title.innerHTML;
    title.innerHTML = '';
    let i = 0;
    
    function typeWriter() {
        if (i < originalText.length) {
            title.innerHTML += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    }
    

    setTimeout(typeWriter, 800);
});