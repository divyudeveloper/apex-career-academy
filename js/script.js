/* =========================================
   APEX CAREER ACADEMY
   MAIN JAVASCRIPT
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");


/* =========================================
   MOBILE MENU
========================================= */

if (menuToggle) {

    menuToggle.addEventListener("click", () => {

        const isOpen =
            navMenu.classList.toggle("mobile-active");

        menuToggle.setAttribute(
            "aria-expanded",
            isOpen
        );

    });

}


/* Close mobile menu after clicking a link */

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("mobile-active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});


/* =========================================
   NAVBAR SCROLL EFFECT
========================================= */

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 30) {

        header.style.background =
            "rgba(5, 5, 5, 0.94)";

    } else {

        header.style.background =
            "rgba(7, 7, 7, 0.75)";

    }

});


/* =========================================
   ACTIVE NAVIGATION
========================================= */

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {

    const scrollPosition =
        window.scrollY + 150;

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop;

        const sectionHeight =
            section.offsetHeight;

        const sectionId =
            section.getAttribute("id");

        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
        ) {

            navLinks.forEach(link => {

                link.classList.remove("active");

                if (
                    link.getAttribute("href") ===
                    `#${sectionId}`
                ) {

                    link.classList.add("active");

                }

            });

        }

    });

});


/* =========================================
   STAT COUNTERS
========================================= */

const counters =
    document.querySelectorAll("[data-target]");

let countersStarted = false;


function startCounters() {

    if (countersStarted) return;

    countersStarted = true;

    counters.forEach(counter => {

        const target =
            Number(counter.dataset.target);

        let current = 0;

        const increment =
            Math.max(1, Math.ceil(target / 60));


        const updateCounter = () => {

            current += increment;

            if (current >= target) {

                counter.textContent =
                    target.toLocaleString();

                return;

            }

            counter.textContent =
                current.toLocaleString();

            requestAnimationFrame(
                updateCounter
            );

        };


        updateCounter();

    });

}


/* Start counters when stats become visible */

const statsSection =
    document.querySelector(".stats");


if (statsSection) {

    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        startCounters();

                        observer.disconnect();

                    }

                });

            },
            {
                threshold: 0.35
            }
        );


    observer.observe(statsSection);

} 
/* =========================================
   COURSE DATA
========================================= */

const courseData = {

    competitive: {
        tag: "POPULAR PROGRAM",
        title: "Competitive Exam Preparation",
        description:
            "A structured preparation program designed to build strong concepts, improve problem-solving ability and develop consistent exam readiness.",
        duration: "12 Months",
        suitable: "Competitive Exam Aspirants",
        features: [
            "Complete syllabus coverage",
            "Weekly test series",
            "Current affairs support",
            "Study material",
            "Doubt-solving sessions",
            "Personal mentorship"
        ]
    },

    foundation: {
        tag: "FOUNDATION PROGRAM",
        title: "Foundation Courses",
        description:
            "Build strong academic fundamentals with concept-focused teaching, regular practice and continuous performance tracking.",
        duration: "10 Months",
        suitable: "Classes 8–10",
        features: [
            "Concept-based learning",
            "Practice worksheets",
            "Regular assessments",
            "Revision sessions",
            "Doubt support",
            "Progress tracking"
        ]
    },

    academic: {
        tag: "ACADEMIC PROGRAM",
        title: "School Academic Classes",
        description:
            "Comprehensive academic support designed to strengthen subject understanding and improve school examination preparation.",
        duration: "12 Months",
        suitable: "Classes 9–12",
        features: [
            "Subject expert faculty",
            "Complete syllabus coverage",
            "Regular tests",
            "Revision programs",
            "Study resources",
            "Performance analysis"
        ]
    },

    mathscience: {
        tag: "SKILLS PROGRAM",
        title: "Mathematics & Science",
        description:
            "Develop strong analytical thinking and scientific understanding through guided practice and problem-solving sessions.",
        duration: "6 Months",
        suitable: "School Students",
        features: [
            "Concept clarification",
            "Problem-solving practice",
            "Topic-wise tests",
            "Doubt classes",
            "Revision material",
            "Mentor guidance"
        ]
    },

    english: {
        tag: "COMMUNICATION PROGRAM",
        title: "English & Communication",
        description:
            "Improve grammar, vocabulary, communication and confidence through practical and structured learning.",
        duration: "4 Months",
        suitable: "All Levels",
        features: [
            "Grammar fundamentals",
            "Vocabulary building",
            "Speaking practice",
            "Writing skills",
            "Communication sessions",
            "Progress assessment"
        ]
    },

    career: {
        tag: "GUIDANCE PROGRAM",
        title: "Career Guidance Program",
        description:
            "A personalized guidance program to help students understand their strengths, explore opportunities and create meaningful academic goals.",
        duration: "8 Weeks",
        suitable: "Students & Parents",
        features: [
            "Career exploration",
            "Goal setting",
            "Mentorship sessions",
            "Academic planning",
            "Personal guidance",
            "Progress review"
        ]
    }

};


/* =========================================
   COURSE MODAL
========================================= */

const courseModal =
    document.getElementById("courseModal");

const modalOverlay =
    document.getElementById("modalOverlay");

const modalClose =
    document.getElementById("modalClose");

const courseButtons =
    document.querySelectorAll(".course-details-btn");

const modalTag =
    document.getElementById("modalTag");

const modalTitle =
    document.getElementById("modalTitle");

const modalDescription =
    document.getElementById("modalDescription");

const modalDuration =
    document.getElementById("modalDuration");

const modalSuitable =
    document.getElementById("modalSuitable");

const modalFeatures =
    document.getElementById("modalFeatures");


function openCourseModal(courseName) {

    const course =
        courseData[courseName];

    if (!course) return;


    modalTag.textContent =
        course.tag;

    modalTitle.textContent =
        course.title;

    modalDescription.textContent =
        course.description;

    modalDuration.textContent =
        course.duration;

    modalSuitable.textContent =
        course.suitable;


    modalFeatures.innerHTML = "";


    course.features.forEach(feature => {

        const li =
            document.createElement("li");

        li.textContent = feature;

        modalFeatures.appendChild(li);

    });


    courseModal.classList.add("active");

    document.body.style.overflow = "hidden";

}


function closeCourseModal() {

    courseModal.classList.remove("active");

    document.body.style.overflow = "";

}


courseButtons.forEach(button => {

    button.addEventListener("click", () => {

        const courseName =
            button.dataset.course;

        openCourseModal(courseName);

    });

});


modalClose.addEventListener(
    "click",
    closeCourseModal
);


modalOverlay.addEventListener(
    "click",
    closeCourseModal
);


/* Close modal with Escape */

document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        courseModal.classList.contains("active")
    ) {

        closeCourseModal();

    }

}); 
/* =========================================
   RESULT COUNTERS
========================================= */

const resultCounters =
    document.querySelectorAll("[data-result]");

let resultsStarted = false;


function startResultCounters() {

    if (resultsStarted) return;

    resultsStarted = true;


    resultCounters.forEach(counter => {

        const target =
            Number(counter.dataset.result);

        let current = 0;

        const increment =
            Math.max(1, Math.ceil(target / 60));


        function updateResult() {

            current += increment;


            if (current >= target) {

                counter.textContent =
                    target.toLocaleString();

                return;

            }


            counter.textContent =
                current.toLocaleString();


            requestAnimationFrame(
                updateResult
            );

        }


        updateResult();

    });

}


const resultsSection =
    document.querySelector(".results");


if (resultsSection) {

    const resultsObserver =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        startResultCounters();

                        resultsObserver.disconnect();

                    }

                });

            },
            {
                threshold: 0.25
            }
        );


    resultsObserver.observe(resultsSection);

}
/* =========================================
   FAQ ACCORDION
========================================= */

const faqItems =
    document.querySelectorAll(".faq-item");


faqItems.forEach(item => {

    const question =
        item.querySelector(".faq-question");


    question.addEventListener("click", () => {

        const isActive =
            item.classList.contains("active");


        faqItems.forEach(otherItem => {
            otherItem.classList.remove("active");
        });


        if (!isActive) {
            item.classList.add("active");
        }

    });

});


/* =========================================
   GALLERY LIGHTBOX
========================================= */

const galleryItems =
    document.querySelectorAll(".gallery-item");

const galleryLightbox =
    document.getElementById("galleryLightbox");

const lightboxOverlay =
    document.getElementById("lightboxOverlay");

const lightboxClose =
    document.getElementById("lightboxClose");

const lightboxTitle =
    document.getElementById("lightboxTitle");

const lightboxNumber =
    document.getElementById("lightboxNumber");


galleryItems.forEach((item, index) => {

    item.addEventListener("click", () => {

        const title =
            item.dataset.image;

        lightboxTitle.textContent =
            title;

        lightboxNumber.textContent =
            String(index + 1).padStart(2, "0");

        galleryLightbox.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


function closeGalleryLightbox() {

    galleryLightbox.classList.remove("active");

    document.body.style.overflow = "";

}


lightboxClose.addEventListener(
    "click",
    closeGalleryLightbox
);


lightboxOverlay.addEventListener(
    "click",
    closeGalleryLightbox
);


/* Escape key */

document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        galleryLightbox.classList.contains("active")
    ) {

        closeGalleryLightbox();

    }

});
/* =========================================
   ENQUIRY FORM
========================================= */

const enquiryForm =
    document.getElementById("enquiryForm");

const formMessage =
    document.getElementById("formMessage");


if (enquiryForm) {

    enquiryForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const studentName =
                document.getElementById(
                    "studentName"
                ).value.trim();


            const phone =
                document.getElementById(
                    "phone"
                ).value.trim();


            const course =
                document.getElementById(
                    "courseSelect"
                ).value;


            formMessage.className =
                "form-message";


            if (!studentName) {

                formMessage.textContent =
                    "Please enter the student's name.";

                formMessage.classList.add("error");

                return;

            }


            if (!/^[0-9]{10}$/.test(phone)) {

                formMessage.textContent =
                    "Please enter a valid 10-digit phone number.";

                formMessage.classList.add("error");

                return;

            }


            if (!course) {

                formMessage.textContent =
                    "Please select a course.";

                formMessage.classList.add("error");

                return;

            }


            formMessage.textContent =
                `Thanks ${studentName}! Your demo enquiry has been recorded locally.`;

            formMessage.classList.add("success");


            enquiryForm.reset();

        }
    );

}


/* =========================================
   SCROLL TO TOP
========================================= */

const scrollTop =
    document.getElementById("scrollTop");


window.addEventListener(
    "scroll",
    () => {

        if (window.scrollY > 500) {

            scrollTop.classList.add("show");

        } else {

            scrollTop.classList.remove("show");

        }

    }
);


if (scrollTop) {

    scrollTop.addEventListener(
        "click",
        () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );

}