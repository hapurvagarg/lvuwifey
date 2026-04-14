const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const container = document.getElementById('main-container');
const successMessage = document.getElementById('success-message');
const overlay = document.querySelector('.overlay');

// Ensure the button is relative to start
noBtn.style.position = 'relative';

const moveBtnAway = () => {
    // Generate a random translation for the button to "run away"
    // Keep it bound based on screen size so it stays visible on mobile
    const maxX = Math.min(300, window.innerWidth / 3);
    const maxY = Math.min(300, window.innerHeight / 3);
    
    // Random direction and distance
    const randomX = (Math.random() - 0.5) * maxX * 2; 
    const randomY = (Math.random() - 0.5) * maxY * 2;
    
    noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
};

// Just running away on hover is safest and won't disappear
noBtn.addEventListener('mouseenter', moveBtnAway);

// Touch support for mobile devices
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveBtnAway();
});

// Yes button logic
yesBtn.addEventListener('click', () => {
    container.style.opacity = '0';
    setTimeout(() => {
        container.style.display = 'none';
        
        successMessage.style.display = 'block';
        setTimeout(() => {
            successMessage.style.opacity = '1';
        }, 50);

        document.querySelector('.ca-bg').style.width = '100%';
        document.querySelector('.eng-bg').style.width = '0%';
        overlay.style.background = 'rgba(0, 0, 0, 0.4)';
        overlay.style.backdropFilter = 'blur(4px)';
        
    }, 500);
});
