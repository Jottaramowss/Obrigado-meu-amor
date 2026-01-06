document.getElementById('btnCoracoes').addEventListener('click', function() {
    const totalHearts = 40; 

    for (let i = 0; i < totalHearts; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.innerText = '❤️';
            
            heart.style.left = Math.random() * 100 + 'vw';
            
            const duration = Math.random() * 3 + 2;
            heart.style.animationDuration = duration + 's';
            
            heart.style.fontSize = Math.random() * 15 + 15 + 'px';
            heart.style.opacity = Math.random() * 0.5 + 0.5;

            document.body.appendChild(heart);

            // Remove o elemento após a animação
            setTimeout(() => {
                heart.remove();
            }, duration * 1000);
            
        }, i * 150);
    }
});