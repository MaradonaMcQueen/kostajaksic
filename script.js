// =====================
// 1. TYPING EFFECT
// =====================
// Types out "MY PORTFOLIO" letter by letter on page load

const heading = document.querySelector('h1');
const fullText = 'MY PORTFOLIO';
heading.textContent = ''; // clear the heading first

let i = 0;
function typeWriter() {
    if (i < fullText.length) {
        heading.textContent += fullText[i]; // add one letter at a time
        i++;
        setTimeout(typeWriter, 80); // wait 80ms before next letter
    }
}

typeWriter(); // kick it off


// =====================
// 2. FADE IN ON LOAD
// =====================
// Each element fades in one after another (staggered)

const elements = document.querySelectorAll('h3, img, p, a, button');
// querySelectorAll grabs all those elements as a list

elements.forEach((el, index) => {
    el.style.opacity = '0';              // start invisible
    el.style.transform = 'translateY(20px)'; // start 20px lower
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease'; // smooth animation

    setTimeout(() => {
        el.style.opacity = '1';            // fade in
        el.style.transform = 'translateY(0)'; // slide up to normal position
    }, 300 + index * 100);
    // 300ms base delay + 100ms per element = staggered effect
});





// =====================
// 4. SMOOTH OPEN FOR LINKS
// =====================
// Adds a small scale animation when clicking Instagram/YT buttons

const links = document.querySelectorAll('a');

links.forEach(link => {
    link.addEventListener('click', () => {
        const btn = link.querySelector('button');
        if (!btn) return;

        btn.style.transition = 'transform 0.1s ease';
        btn.style.transform = 'scale(0.93)'; // slightly shrink on click

        setTimeout(() => {
            btn.style.transform = 'scale(1)'; // bounce back
        }, 150);
    });
});


// =====================
// 5. CURSOR GLOW EFFECT
// =====================
const glow = document.createElement('div');
glow.style.cssText = `
  position: fixed;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(0,245,160,0.06) 0%, transparent 70%);
  pointer-events: none;
  top: 0;
  left: 0;
  transform: translate(-50%, -50%);
  z-index: 9999;
`;;
document.body.appendChild(glow);

