/* ═══════════════════════════════════════
   JS — Floral Purple Template
   ═══════════════════════════════════════ */

// ── Cover Logic & Music ──
const cover = document.getElementById('cover');
const content = document.getElementById('mainContent');
const btnOpen = document.getElementById('btnOpen');
const btnMusic = document.getElementById('btnMusic');
const bgMusic = document.getElementById('bgMusic');

// URL Parameters untuk Nama Tamu (contoh: index.html?to=Budi)
const urlParams = new URLSearchParams(window.location.search);
const toParam = urlParams.get('to');
const guestNameEl = document.getElementById('guest-name');
if (toParam && guestNameEl) {
    guestNameEl.textContent = toParam;
}

let isMusicPlaying = false;

// Kunci scroll sebelum cover dibuka
document.body.style.overflow = 'hidden';

btnOpen.addEventListener('click', () => {
    cover.classList.add('open');

    // Play music
    bgMusic.play().then(() => {
        isMusicPlaying = true;
        btnMusic.classList.add('spinning');
    }).catch(e => console.log('Autoplay prevented by browser'));

    setTimeout(() => content.classList.remove('hidden'), 300);
    setTimeout(() => {
        cover.classList.add('gone');
        document.body.style.overflow = 'auto';
        startAnimations(); // Trigger Scroll Reveal
    }, 1000);
});

// Toggle Pause/Play Audio
btnMusic.addEventListener('click', () => {
    if (isMusicPlaying) {
        bgMusic.pause();
        btnMusic.classList.remove('spinning');
        btnMusic.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
    } else {
        bgMusic.play();
        btnMusic.classList.add('spinning');
        btnMusic.innerHTML = '<i class="fa-solid fa-music"></i>';
    }
    isMusicPlaying = !isMusicPlaying;
});


// ── Countdown Logic ──
// Format: Month DD, YYYY HH:MM:SS
const weddingDate = new Date('October 28, 2028 08:00:00').getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    const elD = document.getElementById('cdD');
    const elH = document.getElementById('cdH');
    const elM = document.getElementById('cdM');
    const elS = document.getElementById('cdS');

    const pad = n => String(n).padStart(2, '0');

    // Jika waktu saat ini sudah melewati waktu pernikahan
    if (distance < 0) {
        if (elD) elD.textContent = "00";
        if (elH) elH.textContent = "00";
        if (elM) elM.textContent = "00";
        if (elS) elS.textContent = "00";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    if (elD) elD.textContent = pad(days);
    if (elH) elH.textContent = pad(hours);
    if (elM) elM.textContent = pad(minutes);
    if (elS) elS.textContent = pad(seconds);
}

// Jalankan fungsi satu kali langsung saat dimuat
updateCountdown();
// Update angka setiap detik
setInterval(updateCountdown, 1000);


// ── Scroll Animations (IntersectionObserver) ──
const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        } else {
            entry.target.classList.remove('show');
        }
    });
}, observerOptions);

let isObserving = false;
function startAnimations() {
    if (isObserving) return;
    const animatedElements = document.querySelectorAll('.anim');
    animatedElements.forEach(el => observer.observe(el));
    isObserving = true;
}

// ── Gallery Carousel ──
const track = document.querySelector('.carousel-track');
const slides = track ? Array.from(track.children) : [];
const nextButton = document.querySelector('.next-btn');
const prevButton = document.querySelector('.prev-btn');
const dotsNav = document.querySelector('.carousel-nav');
const dots = dotsNav ? Array.from(dotsNav.children) : [];

if (track && slides.length > 0) {
    let currentIndex = 0;

    const moveToSlide = (index) => {
        track.style.transform = `translateX(-${index * 100}%)`;

        slides.forEach(slide => slide.classList.remove('current-slide'));
        slides[index].classList.add('current-slide');

        dots.forEach(dot => dot.classList.remove('current-slide'));
        dots[index].classList.add('current-slide');

        currentIndex = index;
    };

    nextButton.addEventListener('click', () => {
        let nextIndex = currentIndex + 1;
        if (nextIndex >= slides.length) nextIndex = 0;
        moveToSlide(nextIndex);
    });

    prevButton.addEventListener('click', () => {
        let prevIndex = currentIndex - 1;
        if (prevIndex < 0) prevIndex = slides.length - 1;
        moveToSlide(prevIndex);
    });

    dotsNav.addEventListener('click', e => {
        const targetDot = e.target.closest('button');
        if (!targetDot) return;
        const targetIndex = dots.findIndex(dot => dot === targetDot);
        moveToSlide(targetIndex);
    });

    // Autoplay
    let autoplayInterval = setInterval(() => {
        let nextIndex = currentIndex + 1;
        if (nextIndex >= slides.length) nextIndex = 0;
        moveToSlide(nextIndex);
    }, 3500);

    // Pause on hover
    const carouselContainer = document.querySelector('.carousel-container');
    carouselContainer.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
    carouselContainer.addEventListener('mouseleave', () => {
        autoplayInterval = setInterval(() => {
            let nextIndex = currentIndex + 1;
            if (nextIndex >= slides.length) nextIndex = 0;
            moveToSlide(nextIndex);
        }, 3500);
    });
}

// ── Copy to clipboard (Rekening) ──
window.salin = function (txt, btn) {
    navigator.clipboard.writeText(txt).then(() => {
        const orig = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-check"></i> Tersalin!';
        btn.classList.add('ok');
        setTimeout(() => { btn.innerHTML = orig; btn.classList.remove('ok'); }, 2000);
    }).catch(() => {
        const ta = document.createElement('textarea');
        ta.value = txt;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);

        const orig = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-check"></i> Tersalin!';
        btn.classList.add('ok');
        setTimeout(() => { btn.innerHTML = orig; btn.classList.remove('ok'); }, 2000);
    });
};

// ── RSVP Form Logic ──
const rsvpForm = document.getElementById('rsvpForm');
const rsvpMessages = document.getElementById('rsvpMessages');

if (rsvpForm) {
    rsvpForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('rsvpName').value.trim();
        const att = document.getElementById('rsvpAtt').value;
        const msg = document.getElementById('rsvpMessage').value.trim();

        if (!name || !msg || !att) return;

        let badgeClass = 'badge-ragu';
        if (att === 'Hadir') badgeClass = 'badge-hadir';
        if (att === 'Tidak Hadir') badgeClass = 'badge-tidak';

        const msgHtml = `
            <div class="msg-box" style="animation: fadeUpIn 0.5s ease forwards;">
                <h5>${escapeHTML(name)} <span class="badge ${badgeClass}">${escapeHTML(att)}</span></h5>
                <p>${escapeHTML(msg).replace(/\n/g, '<br>')}</p>
            </div>
        `;

        rsvpMessages.insertAdjacentHTML('afterbegin', msgHtml);
        rsvpForm.reset();
        alert('Terima kasih! Pesan dan konfirmasi Anda telah terkirim.');
    });
}

function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
    }[tag] || tag));
}
