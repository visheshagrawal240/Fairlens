// ===============================
// FairLens JavaScript
// ===============================

// Active Navigation
const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll(".nav-links a").forEach(link => {

    const href = link.getAttribute("href");

    if (href === currentPage) {

        link.classList.add("active");

    }

});

// Sticky Navbar Shadow

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 20){

        header.style.boxShadow = "0 4px 15px rgba(0,0,0,0.08)";

    }
    else{

        header.style.boxShadow = "none";

    }

});

// Smooth Scroll (Future Proof)

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});