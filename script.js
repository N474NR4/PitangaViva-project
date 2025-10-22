document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('form-participacao');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const nome = document.getElementById('nome').value;
            const mensagem = document.getElementById('mensagem').value;
            console.log('Ideia enviada:', { nome, mensagem });
            alert('Obrigado! Sua ideia foi enviada.');
            form.reset();
        });
    }

    // Animação suave para seções
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = 0;
        section.style.transform = 'translateY(20px)';
        setTimeout(() => {
            section.style.transition = 'opacity 0.5s, transform 0.5s';
            section.style.opacity = 1;
            section.style.transform = 'translateY(0)';
        }, 100);
    });
});