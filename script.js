let videos = [
    "https://www.youtube.com/embed/wufUX5P2Ds8?si=ZQJkxCKkYA_6F-pA",
    "https://www.youtube.com/embed/J1Ip2sC_lss?si=ojlc2TNEfDw4iuFb",
    "https://www.youtube.com/embed/Zx31bB2vMns?si=eNXsUkkECt8oqmgh",
    "https://www.youtube.com/embed/QNV2DmBxChQ?si=d1zwrNEfAWiU5X8F",
    "https://www.youtube.com/embed/KyndoXN4_ns?si=J4UyAR1wL5nbd-tq",
    "https://www.youtube.com/embed/wJ6GCeSR4ss?si=WIk24fZGy_jcBW0B"
];

let currentVideoIndex = 0;

function updateVideo() {
    const videoFrame = document.getElementById("videoFrame");
    videoFrame.src = videos[currentVideoIndex];
}

function nextVideo() {
    currentVideoIndex = (currentVideoIndex + 1) % videos.length;
    updateVideo();
}

function prevVideo() {
    currentVideoIndex = (currentVideoIndex - 1 + videos.length) % videos.length;
    updateVideo();
}

// Scroll Reveal

ScrollReveal().reveal("#homepage h1", {
    scale: 1.95,
    origin: 'top',
    duration: 700
});

ScrollReveal().reveal("#homepage .gallery", {
    easing: 'ease-in'
});

ScrollReveal().reveal("#about img", {
    distance: '50px',
    origin: 'left',
    duration: 1200
});

ScrollReveal().reveal("#about h1", {
    distance: '50px',
    origin: 'top',
    duration: 1200
});

ScrollReveal().reveal("#about .abt-sec p", {
    easing: 'ease-in',
    duration: 1200
});
