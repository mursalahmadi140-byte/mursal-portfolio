// 1. VARIABLES
const studentName = "Mursal Ahmadi";
let visitorCount = 0; 

// 2. OPERATORS
let firstNumber = 10;
let secondNumber = 5;
let total = firstNumber + secondNumber; 

console.log("Total:", total); 

// 3. CONDITIONS
if (total >= 15) {
    console.log("The result is correct.");
} else {
    console.log("The result is not correct.");
} 

// 4. ARRAYS
const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "Microsoft Word",
    "Microsoft Excel",
    "Graphic Design"
]; 

// 5. LOOPS (only runs on skills.html)
const skillsList = document.getElementById("skillsList");
if (skillsList) {
    for (let i = 0; i < skills.length; i++) {
        const skill = document.createElement("span");
        skill.textContent = skills[i];
        skillsList.appendChild(skill);
    }
} 

// 6. OBJECTS
const student = {
    name: studentName,
    field: "Computer Science",
    interest: "Web Development"
}; 

console.log(student); 

// Display Blog Articles with Images (only runs on blog.html)
const blogs = [
    {
        title: "Introduction to HTML",
        description: "HTML is used to create the structure of websites.",
        image: "images/html.jpg"
    },
    {
        title: "Learning CSS",
        description: "CSS makes websites beautiful and attractive.",
        image: "images/css.jpg"
    },
    {
        title: "JavaScript Basics",
        description: "JavaScript adds interaction to websites.",
        image: "images/js.jpg"
    }
]; 

const blogList = document.getElementById("blogList");
if (blogList) {
    blogs.forEach(function(blog) {
        const article = document.createElement("div");
        article.className = "blog-card"; 

        article.innerHTML = `
            <img src="${blog.image}" alt="${blog.title}" class="blog-img">
            <h3>${blog.title}</h3>
            <p>${blog.description}</p>
        `; 

        blogList.appendChild(article);
    });
} 

// Visitor Counter
visitorCount++;
console.log("Visitor number:", visitorCount); 

// Dark Mode Button
const nav = document.querySelector("nav");
if (nav) {
    const darkButton = document.createElement("button");
    darkButton.textContent = "Dark Mode";
    darkButton.style.margin = "10px"; 

    nav.appendChild(darkButton); 

    darkButton.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");
    });
} 

// Contact Form (only runs on contact.html)
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault(); 

        const name = document.getElementById("name").value;
        const result = document.getElementById("formResult"); 

        result.textContent = "Thank you, " + name + "! Your message is ready."; 

        contactForm.reset();
    });
} 

// Welcome Message
console.log("Welcome to " + student.name + "'s Portfolio!");


