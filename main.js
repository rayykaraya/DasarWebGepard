document.addEventListener('DOMContentLoaded', () => {

  /* === Navbar (Hamburger Menu) === */
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav__links');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  document.querySelectorAll('.nav__links a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });

  /* === ASIDE (Tab Section) === */
  const asideButtons = document.querySelectorAll('.profil .tab-button');
  const asideTabs = document.querySelectorAll('.tab-content');

  asideButtons.forEach(button => {
    button.addEventListener('click', () => {
      asideButtons.forEach(b => b.classList.remove('active'));
      button.classList.add('active');

      asideTabs.forEach(tab => tab.classList.remove('active'));
      const target = button.dataset.tab;
      document.getElementById(target)?.classList.add('active');
    });
  });

  /* === Galeri Video === */
  const mainVideo = document.querySelector('.video-main video');
  const leftPreview = document.querySelector('.video-preview.left video');
  const rightPreview = document.querySelector('.video-preview.right video');
  const btnSound = document.querySelector('.video-main .sound-btn');
  const mainOverlay = document.querySelector('.video-main .overlay');
  const leftOverlay = document.querySelector('.video-preview.left .overlay');
  const rightOverlay = document.querySelector('.video-preview.right .overlay');

  const videos = [
    { src: 'Gambar/GepardVideo1.mp4', title: 'Trailer Gepard' },
    { src: 'Gambar/GepardVideo2.mp4', title: 'Gepard Sibling' },
    { src: 'Gambar/GepardVideo4.mp4', title: 'Gepard Battle' }
  ];

  let current = 0;

  function updateVideos() {
    mainVideo.src = videos[current].src;
    mainVideo.muted = true;
    mainOverlay.textContent = videos[current].title;
    mainVideo.play();
    btnSound.textContent = '🔇';

    const leftIndex = (current - 1 + videos.length) % videos.length;
    leftPreview.src = videos[leftIndex].src;
    leftPreview.muted = true;
    leftOverlay.textContent = videos[leftIndex].title;

    const rightIndex = (current + 1) % videos.length;
    rightPreview.src = videos[rightIndex].src;
    rightPreview.muted = true;
    rightOverlay.textContent = videos[rightIndex].title;
  }

  document.querySelector('.btn.left').addEventListener('click', () => {
    current = (current - 1 + videos.length) % videos.length;
    updateVideos();
  });

  document.querySelector('.btn.right').addEventListener('click', () => {
    current = (current + 1) % videos.length;
    updateVideos();
  });

  btnSound.addEventListener('click', () => {
    mainVideo.muted = !mainVideo.muted;
    btnSound.textContent = mainVideo.muted ? '🔇' : '🔊';
  });

  updateVideos();
});