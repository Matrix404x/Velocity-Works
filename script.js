document.getElementById('year').textContent = new Date().getFullYear();


gsap.registerPlugin(ScrollTrigger);


// background gradient animation
gsap.to("body", {
backgroundPosition: "200% center",
ease: "none",
duration: 20,
repeat: -1,
yoyo: true
});


// hero mockup parallax
gsap.to('#mockup .screen-img', {
y: -80,
ease: 'none',
scrollTrigger: {
trigger: '#home', start: 'top top', end: 'bottom top', scrub: true
}
});


// floating shapes
const shapes = document.querySelectorAll('.shape');
shapes.forEach((shape, i) => {
gsap.to(shape, {
y: 60,
x: i % 2 === 0 ? 40 : -40,
repeat: -1,
yoyo: true,
duration: 6 + i * 2,
ease: "sine.inOut"
});
});


// pin the work section and animate cards
ScrollTrigger.create({
trigger: '#work', start: 'top top', end: '+=1200', pin: true, pinSpacing: true
});


const cards = document.querySelectorAll('.card .img');
gsap.from(cards, {
scale: 1.12,
y: 80,
stagger: 0.12,
ease: 'power2.out',
scrollTrigger: {
trigger: '#work', start: 'top top', end: '+=700', scrub: 1
}
});


// simple reveal on features section
gsap.from('#features h2, #features p', {
y: 40, opacity: 0, stagger: 0.12, duration: 0.8,
scrollTrigger: { trigger: '#features', start: 'top 75%' }
});


// subtle header color change
gsap.to('header', {
backgroundColor: 'rgba(2,6,23,0.45)',
scrollTrigger: { start: 'top -10', end: '+=200', scrub: true }
});


// smooth scroll navigation
document.querySelectorAll('header nav a').forEach(link => {
link.addEventListener('click', e => {
e.preventDefault();
document.querySelector(link.getAttribute('href')).scrollIntoView({behavior:'smooth'});
});
});