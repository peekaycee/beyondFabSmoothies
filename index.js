let navOpen = document.getElementById('navtabs');
let openbtn = document.getElementById('open');
let closebtn = document.getElementById('close');
let form = document.getElementById('form');
const blury = document.getElementById('blur');
const confirmed = document.getElementById('registration-confirmed');
let counter = 1;
let count = 1;
let countdown = 1;
const sections = document.querySelectorAll('.section');
const triggerPoint = window.innerHeight / 5 * 4;
const dropdownBtn = document.getElementById('category-dropdown');
const dropdownList = document.getElementById('category-dropdown-list');

function regbtn() {
    form.classList.toggle('active');
    blury.classList.toggle('active');
}

function toggle() {
    blury.classList.toggle('active');
    form.classList.toggle('active');
}

function toggleSub() {
    blury.classList.remove('active');
    form.classList.toggle('active');
    confirmed.classList.toggle('active');
}

function sectionboxes() {
    window.addEventListener('scroll', () => {
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            if (sectionTop < triggerPoint) {
                section.classList.add('show');
            } else {
                section.classList.remove('show');
            }
        });
    });
}

sectionboxes();

function openNav() {
    navOpen.style.display = 'block';
    openbtn.style.display = "none";
    closebtn.style.display = 'block';
}

function closeNav() {
    navOpen.style.display = 'none';
    openbtn.style.display = "block";
    closebtn.style.display = 'none';
}

function navtabClose() {
    navOpen.style.display = 'none';
    closebtn.style.display = 'none';
    openbtn.style.display = "block";
}

function tab() {
    navOpen.style.display = 'none';
    closebtn.style.display = 'none';
    openbtn.style.display = "block";
}

dropdownBtn.addEventListener('mouseover', function () {
    dropdownList.classList.add('active');
});
dropdownList.addEventListener('click', function () {
    dropdownList.classList.toggle('active');
});

// ======= CACHING AND PERSISTING DATA ======= //
function saveToLocalStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function getFromLocalStorage(key) {
    return JSON.parse(localStorage.getItem(key));
}

document.addEventListener("DOMContentLoaded", () => {
    const lazyImages = document.querySelectorAll("img[data-src]");

    if ("IntersectionObserver" in window) {
        let imgObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    let img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute("data-src");
                    observer.unobserve(img);
                }
            });
        });

        lazyImages.forEach(img => {
            imgObserver.observe(img);
        });
    } else {
        lazyImages.forEach(img => {
            img.src = img.dataset.src;
            img.removeAttribute("data-src");
        });
    }
});
