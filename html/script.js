document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('open-btn');
    const book = document.querySelector('.book');
    const cover = document.querySelector('.cover');
    const pages = document.querySelectorAll('.page');
    const music = document.getElementById('bg-music');
    const musicBtn = document.getElementById('music-btn');

    let currentPage = 0;
    let musicPlaying = false;

    function showPage(index) {
        pages.forEach((p) => p.classList.add('hidden'));
        pages[index].classList.remove('hidden');
        currentPage = index;
    }

    // Botón de música
    musicBtn.addEventListener('click', () => {
        if(!musicPlaying){
            music.currentTime = 29;
            music.volume = 1.0;
            music.play().catch(err => console.log('Error al reproducir audio:', err));
            musicBtn.textContent = '🔇 Pausar Música';
            musicPlaying = true;
        } else {
            music.pause();
            musicBtn.textContent = '🔊 Reproducir Música';
            musicPlaying = false;
        }
    });

    // Abrir libro
    openBtn.addEventListener('click', () => {
        cover.classList.add('hidden');
        book.classList.remove('hidden');
        showPage(0);
    });

    // Navegar páginas
    pages.forEach((page, i) => {
        const nextBtn = page.querySelector('.next-page');
        const prevBtn = page.querySelector('.prev-page');

        if(nextBtn) nextBtn.addEventListener('click', () => {
            if(currentPage < pages.length - 1) showPage(currentPage + 1);
        });

        if(prevBtn) prevBtn.addEventListener('click', () => {
            if(currentPage > 0) showPage(currentPage - 1);
        });
    });

    // Volver a portada
    const homeBtn = document.getElementById('home-btn');
    homeBtn.addEventListener('click', () => {
        book.classList.add('hidden');
        cover.classList.remove('hidden');
        music.pause();
        music.currentTime = 0;
        showPage(0);
        musicBtn.textContent = '🔊 Reproducir Música';
        musicPlaying = false;
    });
});
