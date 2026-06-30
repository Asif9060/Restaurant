/*==========================================================
    AURELIA RESTAURANT
    Premium Landing Page
==========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*=========================================
        Sticky Navbar
    =========================================*/

    const header = document.querySelector(".header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 60) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    });


    /*=========================================
        Active Navigation
    =========================================*/

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-links a");

    function activeMenu() {

        const scrollY = window.scrollY;

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            const id = section.getAttribute("id");

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {

                navLinks.forEach(link => {
                    link.classList.remove("active");
                });

                const activeLink = document.querySelector(`.nav-links a[href="#${id}"]`);

                if (activeLink) {
                    activeLink.classList.add("active");
                }

            }

        });

    }

    window.addEventListener("scroll", activeMenu);


    /*=========================================
        Smooth Reveal Animation
    =========================================*/

    const revealItems = document.querySelectorAll(
        ".hero-left,.hero-right,.dish-card,.about-image,.about-content,.menu-item,.testimonial,.gallery-item,.reserve-box,.footer-grid"
    );

    const revealObserver = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                }

            });

        },

        {
            threshold: .15
        }

    );

    revealItems.forEach(item => {

        item.classList.add("hidden");

        revealObserver.observe(item);

    });


    /*=========================================
        Stagger Cards
    =========================================*/

    document.querySelectorAll(".dish-card").forEach((card, index) => {

        card.style.transitionDelay = `${index * .12}s`;

    });

    document.querySelectorAll(".testimonial").forEach((card, index) => {

        card.style.transitionDelay = `${index * .15}s`;

    });

    document.querySelectorAll(".gallery-item").forEach((card, index) => {

        card.style.transitionDelay = `${index * .08}s`;

    });


    /*=========================================
        Floating Hero Image
    =========================================*/

    const heroImage = document.querySelector(".hero-image");

    let float = 0;

    function floatingAnimation() {

        float += 0.02;

        heroImage.style.transform =
            `translateY(${Math.sin(float) * 10}px)`;

        requestAnimationFrame(floatingAnimation);

    }

    if (heroImage) {

        floatingAnimation();

    }


    /*=========================================
        Mouse Parallax
    =========================================*/

    const hero = document.querySelector(".hero");

    hero.addEventListener("mousemove", e => {

        const x = (window.innerWidth / 2 - e.clientX) / 35;
        const y = (window.innerHeight / 2 - e.clientY) / 35;

        heroImage.style.transform =
            `translate(${x}px,${y}px)`;

    });

    hero.addEventListener("mouseleave", () => {

        heroImage.style.transform = "translate(0,0)";

    });


    /*=========================================
        Counter Animation
    =========================================*/

    const counters = document.querySelectorAll(".stat h2");

    let counterStarted = false;

    function animateCounters() {

        if (counterStarted) return;

        const trigger = document.querySelector(".hero-stats");

        const triggerTop = trigger.getBoundingClientRect().top;

        if (triggerTop < window.innerHeight - 80) {

            counterStarted = true;

            counters.forEach(counter => {

                const text = counter.innerText;

                const number = parseInt(text.replace(/\D/g, ""));

                const suffix = text.replace(/[0-9]/g, "");

                let count = 0;

                const speed = number / 80;

                const update = () => {

                    count += speed;

                    if (count < number) {

                        counter.innerText =
                            Math.floor(count) + suffix;

                        requestAnimationFrame(update);

                    } else {

                        counter.innerText = text;

                    }

                }

                update();

            });

        }

    }

    window.addEventListener("scroll", animateCounters);

    animateCounters();


    /*=========================================
        Button Ripple
    =========================================*/

    document.querySelectorAll(".btn").forEach(button => {

        button.addEventListener("click", function (e) {

            const circle = document.createElement("span");

            const diameter = Math.max(
                this.clientWidth,
                this.clientHeight
            );

            circle.style.width = circle.style.height = diameter + "px";

            circle.style.left =
                e.clientX - this.offsetLeft - diameter / 2 + "px";

            circle.style.top =
                e.clientY - this.offsetTop - diameter / 2 + "px";

            circle.classList.add("ripple");

            const ripple = this.querySelector(".ripple");

            if (ripple) ripple.remove();

            this.appendChild(circle);

        });

    });


    /*=========================================
        Reservation Form
    =========================================*/

    const form = document.querySelector(".reserve-form");

    form.addEventListener("submit", e => {

        e.preventDefault();

        alert("🎉 Thank you! Your reservation request has been received.");

        form.reset();

    });


    /*=========================================
        Auto Rotate Testimonials
    =========================================*/

    const testimonialCards =
        document.querySelectorAll(".testimonial");

    let current = 0;

    function rotateTestimonials() {

        testimonialCards.forEach(card => {

            card.style.opacity = ".4";
            card.style.transform = "scale(.95)";

        });

        testimonialCards[current].style.opacity = "1";
        testimonialCards[current].style.transform = "scale(1.03)";

        current++;

        if (current >= testimonialCards.length) {

            current = 0;

        }

    }

    if (testimonialCards.length > 0) {

        rotateTestimonials();

        setInterval(rotateTestimonials, 3000);

    }


    /*=========================================
        Gallery Hover Tilt
    =========================================*/

    document.querySelectorAll(".gallery-item").forEach(item => {

        item.addEventListener("mousemove", e => {

            const rect = item.getBoundingClientRect();

            const x = e.clientX - rect.left;

            const y = e.clientY - rect.top;

            const rotateY = (x / rect.width - .5) * 12;

            const rotateX = (y / rect.height - .5) * -12;

            item.style.transform =
                `perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                scale(1.04)`;

        });

        item.addEventListener("mouseleave", () => {

            item.style.transform =
                "perspective(1000px) rotateX(0) rotateY(0) scale(1)";

        });

    });


    /*=========================================
        Scroll Progress Bar
    =========================================*/

    const progress = document.createElement("div");

    progress.style.position = "fixed";
    progress.style.left = "0";
    progress.style.top = "0";
    progress.style.height = "4px";
    progress.style.width = "0";
    progress.style.background = "#d4af37";
    progress.style.zIndex = "99999";

    document.body.appendChild(progress);

    window.addEventListener("scroll", () => {

        const total =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const current =
            window.pageYOffset;

        progress.style.width =
            (current / total) * 100 + "%";

    });


    /*=========================================
        Back To Top
    =========================================*/

    const topBtn = document.createElement("button");

    topBtn.innerHTML =
        '<i class="fa-solid fa-arrow-up"></i>';

    topBtn.className = "backToTop";

    document.body.appendChild(topBtn);

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

    window.addEventListener("scroll", () => {

        if (window.scrollY > 500) {

            topBtn.classList.add("showTop");

        } else {

            topBtn.classList.remove("showTop");

        }

    });


    /*=========================================
        Cursor Glow
    =========================================*/

    const cursor = document.createElement("div");

    cursor.className = "cursor-glow";

    document.body.appendChild(cursor);

    window.addEventListener("mousemove", e => {

        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";

    });

});