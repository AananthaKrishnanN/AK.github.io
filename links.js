/* EDIT ONLY THIS FILE to add or change links and pictures.
   Paste each link between the quotes. An empty link shows "(link coming soon)".
   For pictures: upload the image to this repository, then type its exact file name.
   An empty or missing picture is simply not shown. */

const LINKS = {
    cv:               "https://drive.google.com/file/d/1CZbB6iG9qTz9ROtnplV6PlT9WchAI8e1/view?usp=sharing",
    btpReport:        "https://drive.google.com/file/d/1yQTJsbo3nvyg3ZoB9IuFS3vcne6HCkIQ/view?usp=sharing",
    btpPresentation:  "https://docs.google.com/presentation/d/1t5totLNJmUP7cpPuldJ_SrdeVuDuINu9/edit?usp=sharing&ouid=111456404174849548496&rtpof=true&sd=true",
    scitechPaper:     "https://drive.google.com/file/d/1ezr7cDp-cnxj0D_w0JMxEVV2_mmwoK-u/view?usp=sharing",
    aviationAbstract: "https://drive.google.com/file/d/1NovWBq1sk4sM38iNOGgj8I8rWj8V8eqC/view?usp=sharing",
    experimentVideo:  "https://drive.google.com/file/d/1RRcJ340ImHascp29Zm7PnpKNHSF-rH80/view?usp=sharing"
};

const IMAGES = {
    experimentShock:     "Shock_meets_injector.gif", // animated GIF, loops by itself
    experimentRig:       "",                         // photo of the experimental setup
    experimentSchlieren: "",                         // another Schlieren frame or GIF
    cfdVorticity:        "Picture2.gif",             // air-air jet, vorticity
    cfdTracer:           "Picture1.gif",             // air-air jet, tracer
    cfdVerification:     "",                         // NASA coflowing-jet comparison plot
    cfdResult:           ""                          // shock and interface result
};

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
    const backup = document.getElementById(fig.dataset.image + '-backup');
    const missing = () => { fig.hidden = true; if (backup) backup.hidden = false; };
    if (!file) { missing(); return; }
    const img = fig.querySelector('img');
    img.addEventListener('error', missing);
    img.src = file;
    fig.hidden = false;
});

/* Click a picture to see it larger. Press Escape or click again to close. */
const viewer = document.createElement('dialog');
viewer.className = 'viewer';
viewer.setAttribute('aria-label', 'Enlarged picture');
viewer.innerHTML = '<img alt="">';
document.body.appendChild(viewer);
viewer.addEventListener('click', () => viewer.close());
document.querySelectorAll('img.project-image').forEach(img => {
    img.tabIndex = 0;
    const open = () => {
        viewer.firstChild.src = img.src;
        viewer.firstChild.alt = img.alt;
        viewer.showModal();
    };
    img.addEventListener('click', open);
    img.addEventListener('keydown', e => { if (e.key === 'Enter') open(); });
});
