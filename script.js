const Btn = document.getElementById('btn');

Btn.addEventListener('click', () => {
    const randomColor = Math.floor(Math.random()*20 +1)
    document.body.style.backgroundColor = `hsl(${randomColor * 18}, 100%, 50%)`
});
