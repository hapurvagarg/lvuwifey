const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const container = document.getElementById('main-container');
const successMessage = document.getElementById('success-message');
const overlay = document.querySelector('.overlay');

// Ensure the button is relative to start
noBtn.style.position = 'relative';

let currentTx = 0;
let currentTy = 0;

const moveBtnAway = () => {
    // Determine the safe bounds for the button to stay absolutely on screen
    const rect = noBtn.getBoundingClientRect();
    
    // original resting position of the button (without current transform)
    const origLocX = rect.left - currentTx;
    const origLocY = rect.top - currentTy;
    
    // We want the button's left/top to always be within these min/max safe zones
    const padding = 20;
    const safeMinX = padding;
    const safeMaxX = window.innerWidth - rect.width - padding;
    const safeMinY = padding;
    const safeMaxY = window.innerHeight - rect.height - padding;
    
    // Check if safeMaxX < safeMinX (e.g. somehow button is huge). Avoid error.
    if (safeMaxX < safeMinX || safeMaxY < safeMinY) return;

    // Pick a completely new, safe position on screen
    const newLeft = safeMinX + Math.random() * (safeMaxX - safeMinX);
    const newTop = safeMinY + Math.random() * (safeMaxY - safeMinY);
    
    // Calculate what translation values get us to the new safe position
    currentTx = newLeft - origLocX;
    currentTy = newTop - origLocY;
    
    noBtn.style.transform = `translate(${currentTx}px, ${currentTy}px)`;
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
        overlay.style.background = 'rgba(0, 0, 0, 0.6)';
        overlay.style.backdropFilter = 'blur(6px)';
        
    }, 500);
});
