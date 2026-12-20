
/* =================================
   SHAIDS FACULTY DATA
================================= */

const facultyData = [

    {
        id: 1,
        name: "Dr. Faculty Member One",
        designation: "Professor & HOD",
        qualification: "",
        specialization: "",
        imageUrl: "",
        order: 1
    },

    {
        id: 2,
        name: "Dr. Faculty Member Two",
        designation: "Assistant Professor",
        qualification: "",
        specialization: "",
        imageUrl: "",
        order: 2
    },

    {
        id: 3,
        name: "Prof. Faculty Member Three",
        designation: "Assistant Professor",
        qualification: "",
        specialization: "",
        imageUrl: "",
        order: 3
    },

    {
        id: 4,
        name: "Faculty Member Four",
        designation: "Assistant Professor",
        qualification: "",
        specialization: "",
        imageUrl: "",
        order: 4
    },

    {
        id: 5,
        name: "Faculty Member Five",
        designation: "Assistant Professor",
        qualification: "",
        specialization: "",
        imageUrl: "",
        order: 5
    },

    {
        id: 6,
        name: "Faculty Member Six",
        designation: "Assistant Professor",
        qualification: "",
        specialization: "",
        imageUrl: "",
        order: 6
    },

    {
        id: 7,
        name: "Faculty Member Seven",
        designation: "Assistant Professor",
        qualification: "",
        specialization: "",
        imageUrl: "",
        order: 7
    },

    {
        id: 8,
        name: "Faculty Member Eight",
        designation: "Assistant Professor",
        qualification: "",
        specialization: "",
        imageUrl: "",
        order: 8
    }

];


/* =================================
   PLACEHOLDER IMAGE
================================= */

function createPlaceholder(name) {

    const initials = name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map(word => word[0])
        .join("")
        .toUpperCase();

    const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="300" height="300"
         viewBox="0 0 300 300">

        <rect width="300" height="300" fill="#1B022C"/>

        <circle cx="150" cy="110" r="48"
                fill="#A98AF4" opacity="0.6"/>

        <path d="M55 300 C65 190 235 190 245 300"
              fill="#400691"/>

        <text x="150" y="280"
              text-anchor="middle"
              font-size="1"
              fill="white">${initials}</text>

    </svg>`;

    return "data:image/svg+xml;charset=UTF-8," +
        encodeURIComponent(svg);
}


/* =================================
   IMAGEKIT URL OPTIMIZATION
================================= */

function optimizeImage(url) {

    if (!url) return "";

    try {

        const image = new URL(url);

        if (!image.hostname.endsWith("imagekit.io")) {
            return url;
        }

        image.pathname =
            image.pathname.replace(/\/$/, "") +
            "/tr:w-320,h-320,fo-auto,q-85";

        return image.toString();

    } catch {

        return url;

    }
}


/* =================================
   GENERATE FACULTY CARDS
================================= */

const facultyGrid =
    document.getElementById("facultyGrid");

function renderFaculty() {

    const sortedFaculty = [...facultyData].sort(
        (a, b) => a.order - b.order
    );

    facultyGrid.replaceChildren();

    sortedFaculty.forEach((faculty, index) => {

        const card = createFacultyCard(faculty, index);

        facultyGrid.appendChild(card);

    });

}


/* =================================
   ANIMATED FACULTY RENDERING
================================= */

function renderFaculty() {

    const sortedFaculty = [...facultyData].sort(
        (a, b) => a.order - b.order
    );

    facultyGrid.replaceChildren();

    sortedFaculty.forEach((faculty, index) => {

        const card = createFacultyCard(faculty, index);

        facultyGrid.appendChild(card);

    });

    // Animate cards when they enter the screen

    const observer = new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );

    document.querySelectorAll(".faculty-card").forEach(card => {

        observer.observe(card);

    });

}

renderFaculty();


function createFacultyCard(faculty, index) {

    const card = document.createElement("div");

    card.className = "faculty-card";

    card.style.animationDelay =
        `${Math.min(index * 55, 440)}ms`;


    // Faculty image

    const image = document.createElement("img");

    image.className = "faculty-image";

    image.alt = `Portrait of ${faculty.name}`;

    image.width = 150;
    image.height = 150;

    image.loading = index < 4 ? "eager" : "lazy";

    image.decoding = "async";

    image.src = faculty.imageUrl
        ? optimizeImage(faculty.imageUrl)
        : createPlaceholder(faculty.name);


    // Fallback image

    image.onerror = function () {

        this.onerror = null;

        this.src = createPlaceholder(faculty.name);

    };


    // Faculty name

    const name = document.createElement("h3");

    name.className = "faculty-name";

    name.textContent = faculty.name;


    // Designation

    const designation = document.createElement("p");

    designation.className = "faculty-designation";

    designation.textContent = faculty.designation;


    card.appendChild(image);

    card.appendChild(name);

    card.appendChild(designation);


    // Optional information

    const extraDetails = [
        faculty.qualification,
        faculty.specialization
    ].filter(Boolean);

    if (extraDetails.length > 0) {

        const extra = document.createElement("p");

        extra.className = "faculty-extra";

        extra.textContent = extraDetails.join(" · ");

        card.appendChild(extra);

    }

    return card;

}


/* =================================
   RENDER ALL FACULTY
================================= */

function renderFaculty() {

    const sortedFaculty = [...facultyData].sort(
        (a, b) => a.order - b.order
    );

    facultyGrid.replaceChildren();

    sortedFaculty.forEach((faculty, index) => {

        const card = createFacultyCard(faculty, index);

        facultyGrid.appendChild(card);

    });

    facultyCount.textContent =
        `${sortedFaculty.length} FACULTY MEMBERS`;

}

renderFaculty();


/* =================================
   MOBILE NAVIGATION
================================= */

const menuBtn = document.getElementById("menuBtn");

const navigation = document.getElementById("navigation");


menuBtn.addEventListener("click", () => {

    navigation.classList.toggle("active");

    const isOpen =
        navigation.classList.contains("active");

    menuBtn.setAttribute("aria-expanded", String(isOpen));

});


/* Close menu after clicking a navigation link */

navigation.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navigation.classList.remove("active");

        menuBtn.setAttribute("aria-expanded", "false");

    });

});
