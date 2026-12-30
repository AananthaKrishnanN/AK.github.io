/* EDIT ONLY THIS FILE to add or change links and pictures.
   Paste each link between the quotes. An empty link shows "(link coming soon)".
   For pictures: upload the image to this repository, then type its exact file name.
   An empty picture is simply not shown. */

const LINKS = {
    cv:               "https://drive.google.com/file/d/1CZbB6iG9qTz9ROtnplV6PlT9WchAI8e1/view?usp=sharing",
    btpReport:        "https://drive.google.com/file/d/1yQTJsbo3nvyg3ZoB9IuFS3vcne6HCkIQ/view?usp=sharing",
    btpPresentation:  "https://docs.google.com/presentation/d/1t5totLNJmUP7cpPuldJ_SrdeVuDuINu9/edit?usp=sharing&ouid=111456404174849548496&rtpof=true&sd=true",
    scitechPaper:     "https://drive.google.com/file/d/1ezr7cDp-cnxj0D_w0JMxEVV2_mmwoK-u/view?usp=sharing",
    aviationAbstract: "https://drive.google.com/file/d/1NovWBq1sk4sM38iNOGgj8I8rWj8V8eqC/view?usp=sharing",
    experimentVideo:  "https://drive.google.com/file/d/1RRcJ340ImHascp29Zm7PnpKNHSF-rH80/view?usp=sharing"
};

const IMAGES = {
    experimentRig:      "",   // photo of the experimental setup
    experimentSchlieren:"",   // a Schlieren frame or GIF
    cfdVerification:    "",   // NASA coflowing-jet comparison plot
    cfdResult:          ""    // a result from the current solver
};

// The looping video. Upload the file to this repository with exactly this name.
// If it is missing, visitors see a "Watch the video" link to Google Drive instead.
const VIDEO = "Shock_meets_injector.gif";

/* ---- No need to edit below this line ---- */
document.querySelectorAll('[data-link]').forEach(a => {
    const url = LINKS[a.dataset.link];
    if (url) {
        a.href = url; a.target = '_blank'; a.rel = 'noopener';
    } else {
        a.removeAttribute('href');
        a.classList.add('pending');
        a.textContent = a.textContent.replace('↗', '').trim() + ' (link coming soon)';
    }
});
document.querySelectorAll('[data-image]').forEach(fig => {
    const file = IMAGES[fig.dataset.image];
    if (file) { fig.querySelector('img').src = file; fig.hidden = false; }
});

const video = document.getElementById('experiment-video');
if (video) {
    const box = document.getElementById('experiment-video-box');
    const backup = document.getElementById('experiment-video-backup');
    const useBackup = () => { box.hidden = true; backup.hidden = false; };
    if (VIDEO) {
        video.addEventListener('loadeddata', () => { box.hidden = false; backup.hidden = true; });
        video.addEventListener('error', useBackup);
        video.src = VIDEO;
        // Some browsers skip autoplay while the tab is hidden, so start it when it appears
        new IntersectionObserver(e => {
            if (e[0].isIntersecting) video.play().catch(() => {}); else video.pause();
        }).observe(video);
    } else { useBackup(); }
}
