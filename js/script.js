const btn = document.getElementById('btn-explorer');
const msg = document.getElementById('message-display');

btn.addEventListener('click', function() {
    msg.innerHTML = "Bienvenue dans le Djerid ! 🌴✨";
    msg.style.setProperty('color', '#2e2d2d', 'important'); 
    window.location.hash = 'discover';
});