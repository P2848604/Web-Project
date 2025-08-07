
document.addEventListener("DOMContentLoaded", () => {
    showSection('home');
    loadCourses();
});

function showSection(sectionId) {
    const sections = document.querySelectorAll('main section');
    sections.forEach(section => {
        section.style.display = section.id === sectionId ? 'block' : 'none';
    });
}

function loadCourses() {
    const courses = [
        {
            title: "Introduction to Programming",
            description: "Learn the fundamentals of programming using modern languages.",
            image: "https://img.icons8.com/ios-filled/100/code.png"
        },
        {
            title: "Web Development Basics",
            description: "Understand HTML, CSS, and JavaScript to build static websites.",
            image: "https://img.icons8.com/ios-filled/100/web.png"
        },
        {
            title: "Data Structures & Algorithms",
            description: "Master problem-solving techniques and efficient code practices.",
            image: "https://img.icons8.com/ios-filled/100/flow-chart.png"
        },
        {
            title: "Database Management Systems",
            description: "Explore relational databases, SQL, and data modeling concepts.",
            image: "https://img.icons8.com/ios-filled/100/database.png"
        },
        {
            title: "Software Engineering Principles",
            description: "Learn best practices in software design, testing, and maintenance.",
            image: "https://img.icons8.com/ios-filled/100/software.png"
        }
    ];

    const container = document.querySelector(".course-container");
    if (!container) return;

    container.innerHTML = "";

    courses.forEach(course => {
        const card = document.createElement("div");
        card.className = "course-card";
        card.innerHTML = `
            <img src="${course.image}" alt="${course.title}" class="course-icon" />
            <h3>${course.title}</h3>
            <p>${course.description}</p>
        `;
        container.appendChild(card);
    });
}
