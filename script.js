document.addEventListener('mousemove', (e) => {
    const c = document.querySelector('.custom-cursor');
    const f = document.querySelector('.cursor-follower');
    c.style.left = e.clientX + 'px'; c.style.top = e.clientY + 'px';
    f.style.left = (e.clientX - 10) + 'px'; f.style.top = (e.clientY - 10) + 'px';
    const stats = document.querySelector('.parallax-stats');
    if (stats) {
        let xAxis = (window.innerWidth / 2 - e.pageX) / 25;
        let yAxis = (window.innerHeight / 2 - e.pageY) / 25;
        stats.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    }
});
function toggleMenu() {
    const m = document.getElementById("fullMenu");
    m.style.display = (m.style.display === "block") ? "none" : "block";
}
function toggleFaq(card) {
    const content = card.querySelector('.faq-content');
    content.style.display = (content.style.display === 'block') ? 'none' : 'block';
}
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            if(entry.target.classList.contains('stats')) runCounters();
        }
    });
}, { threshold: 0.2 });
document.querySelectorAll('.fade-in-section').forEach(s => observer.observe(s));
function runCounters() {
    document.querySelectorAll('.counter').forEach(counter => {
        if (counter.dataset.started === "true") return;
        counter.dataset.started = "true";
        const update = () => {
            const target = +counter.getAttribute('data-target');
            const c = +counter.innerText;
            const inc = target / 400; 
            if(c < target) { counter.innerText = Math.ceil(c + inc); setTimeout(update, 30); } else counter.innerText = target;
        };
        update();
    });
}