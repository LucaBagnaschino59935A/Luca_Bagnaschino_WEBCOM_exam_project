const buttons = document.querySelectorAll('.tab-btn');
const sections = document.querySelectorAll('.tab-content');

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        const target = btn.dataset.tab;

        sections.forEach(sec => sec.classList.remove('active'));
        document.getElementById(target).classList.add('active');

        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});

function acceptCookies() {
    document.getElementById('cookieBanner').style.display = 'none';
}