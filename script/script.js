document.addEventListener("DOMContentLoaded", function () {
    const toggler = document.querySelector(".navbar-toggler");
    const nav = document.querySelector(".nav");

    toggler.addEventListener("click", function () {
        nav.classList.toggle("show");
        toggler.classList.toggle("active");
    });
});



const scrollingText = document.getElementById('scrollingText');
let scrollAmount = 0;

function scrollText() {
    // Move the text to the left
    scrollAmount -= 1; // Adjust speed by changing this value

    // If the text has scrolled completely out of view, reset the scroll position
    if (scrollAmount <= -scrollingText.scrollWidth / 2) {
        scrollAmount = 0;
    }

    scrollingText.style.transform = `translateX(${scrollAmount}px)`;

    // Request the next animation frame
    requestAnimationFrame(scrollText);
}

// Start the animation
scrollText();


// hero-scroll
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));

    if (index < 0) {
        currentSlide = slides.length - 1;
    } else if (index >= slides.length) {
        currentSlide = 0;
    } else {
        currentSlide = index;
    }

    slides[currentSlide].classList.add('active');
    const slideWidth = slides[0].offsetWidth;
    document.querySelector('.hero-slider').style.transform = `translateX(-${slideWidth * currentSlide}px)`;
}


setInterval(() => {
    showSlide(currentSlide + 1);
}, 3000); 

showSlide(0);
// hero-scroll-end


document.addEventListener('DOMContentLoaded', function () {
    const video = document.querySelector('.jewelry-video');
    const volumeControl = document.querySelector('.volume-control');
    let isMuted = false;

    // Ensure video plays with sound (may be restricted by browser autoplay policies)
    video.muted = false;

    // Handle volume control
    volumeControl.addEventListener('click', function () {
        isMuted = !isMuted;
        video.muted = isMuted;

        // Update icon
        if (isMuted) {
            volumeControl.innerHTML = `
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 15V9H7L12 4V20L7 15H3Z" fill="currentColor"/>
                    <path d="M16.5 12C16.5 10.23 15.48 8.71 14 7.97V16.02C15.48 15.29 16.5 13.77 16.5 12Z" fill="currentColor"/>
                    <line x1="2" y1="2" x2="22" y2="22" stroke="currentColor" stroke-width="2"/>
                </svg>
            `;
        } else {
            volumeControl.innerHTML = `
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 15V9H7L12 4V20L7 15H3Z" fill="currentColor"/>
                    <path d="M16.5 12C16.5 10.23 15.48 8.71 14 7.97V16.02C15.48 15.29 16.5 13.77 16.5 12Z" fill="currentColor"/>
                    <path d="M14 3.23V5.29C16.89 6.15 19 8.83 19 12C19 15.17 16.89 17.85 14 18.71V20.77C18.01 19.86 21 16.28 21 12C21 7.72 18.01 4.14 14 3.23Z" fill="currentColor"/>
                </svg>
            `;
        }
    });

    // Attempt to play video with sound (may require user interaction)
    function attemptPlay() {
        video.play()
            .then(() => {
                // Autoplay worked
            })
            .catch(error => {
                // Autoplay was prevented
                console.log("Autoplay prevented:", error);
                // Show some UI to let user know they need to interact
            });
    }

    // Try to play when user interacts with page
    document.addEventListener('click', function () {
        attemptPlay();
    }, {
        once: true
    });

    // Initial attempt
    attemptPlay();
});

document.addEventListener('DOMContentLoaded', function() {
            // Get DOM elements
            const navbarToggler = document.querySelector('.navbar-toggler');
            const nav = document.querySelector('.nav');
            const overlay = document.querySelector('.overlay');
            const navLinks = document.querySelectorAll('.nav a');
            
            // Toggle menu function
            function toggleMenu() {
                nav.classList.toggle('active');
                overlay.classList.toggle('active');
                
                // Change icon based on menu state
                const icon = navbarToggler.querySelector('i');
                if (nav.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
            
            // Add click event to toggle button
            navbarToggler.addEventListener('click', toggleMenu);
            
            // Add click event to overlay to close menu
            overlay.addEventListener('click', toggleMenu);
            
            // Add click events to nav links to close menu when a link is clicked
            navLinks.forEach(link => {
                link.addEventListener('click', function() {
                    if (nav.classList.contains('active')) {
                        toggleMenu();
                    }
                });
            });
            
            // Close menu when pressing Escape key
            document.addEventListener('keydown', function(event) {
                if (event.key === 'Escape' && nav.classList.contains('active')) {
                    toggleMenu();
                }
            });
        });