document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('open-btn');
    const envelope = document.getElementById('envelope');
    const letterContent = document.getElementById('letter-content');

    openBtn.addEventListener('click', () => {
        // 1. Open the flap (optional visual step, but here we just transition the whole envelope)

        // 2. Animate envelope away/open
        envelope.classList.add('open');

        // 3. Show the letter content with the gift
        // We use a slight delay matching the CSS transition
        setTimeout(() => {
            letterContent.classList.add('show');
        }, 500); // Trigger halfway through envelope fade
    });
});
