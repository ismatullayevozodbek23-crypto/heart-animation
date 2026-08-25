const ui = document.getElementById('ui');
const totalWords = 80;

for (let i = 0; i < totalWords; i++) {
    const word = document.createElement('div');
    word.className = 'love_word';
    word.innerText = 'I love you Madina';

    const t = (i / totalWords) * Math.PI * 2;
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));

    const scale = 15;
    word.style.transform = `translate3d(${x * scale}px, ${y * scale}px, 0px)`;
    
    ui.appendChild(word);
}