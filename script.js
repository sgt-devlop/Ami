document.addEventListener("DOMContentLoaded", () => {
    const container = document.querySelector('.scroll-container');
    const scrollButtons = document.querySelectorAll('.scroll-down');

    // 1. Click-to-scroll feature for the arrows
    scrollButtons.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            const nextSection = document.getElementById(`page${index + 2}`);
            if (nextSection) {
                nextSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // 2. Hide scroll indicators gracefully on the final page
    container.addEventListener('scroll', () => {
        const isAtBottom = container.scrollTop + container.clientHeight >= container.scrollHeight - 50;
        
        scrollButtons.forEach(btn => {
            btn.style.opacity = isAtBottom ? '0' : '1';
            btn.style.pointerEvents = isAtBottom ? 'none' : 'auto';
        });
    });
});
