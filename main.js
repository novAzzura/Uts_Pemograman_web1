function showSection(sectionId) {
            document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
            document.getElementById(sectionId).classList.add('active');
        }
  
function showDetail(filmId) {
    showSection('detail');
    document.getElementById('detail-content').innerHTML = getFilmDetail(filmId);
    document.getElementById('back-button').onclick = () => showSection('home');    
}
