const btnBuka = document.getElementById('btnBuka');
const btnTutup = document.getElementById('btnTutup');
const modal = document.getElementById('modalOverlay');

btnBuka.addEventListener('click', () => {
    modal.style.display = 'block';
});

btnTutup.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});