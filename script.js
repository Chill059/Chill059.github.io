const themeButton = document.getElementById("theme-button");

let darkMode = false;

themeButton.addEventListener("click", function () {
darkMode = !darkMode;

document.body.classList.toggle("dark-mode", darkMode);

if (darkMode) {
themeButton.textContent = "Light Mode";
} else {
themeButton.textContent = "Dark Mode";
}
});

const projects = [
{
title: "Flash Game Collection",
description: "A website showcasing a collection of flash games using HTML, CSS, and JavaScript.",
image: "images/project1.jpg"
},
{
title: "My First Website Attempt",
description: "First attempt on making a website using HTML.",
image: "images/project2.jpg"
},
{
title: "JavaScript Lab",
description: "Learning to use JavaScript combining with HTML.",
image: "images/project3.jpg"
}
];

const projectJSON = JSON.stringify(projects);
const projectData = JSON.parse(projectJSON);

function displayProjects(items) {
const gallery = document.getElementById("project-gallery");

gallery.innerHTML = "";

for (const project of items) {
const card = document.createElement("article");

card.className = "project-card";

card.innerHTML = `
<img src="${project.image}"
alt="Screenshot of ${project.title}"
width="800"
height="600"
loading="lazy">
<h3>${project.title}</h3>
<p>${project.description}</p>
`;

gallery.appendChild(card);
}
}

displayProjects(projectData);

const form = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

function validateForm() {
const name = document.getElementById("name").value.trim();
const message = document.getElementById("message").value.trim();

if (name.length < 2) {
feedback.textContent = "Please enter a valid name.";
return false;
}

if (message.length < 10) {
feedback.textContent = "Message must contain at least 10 characters.";
return false;
}

return true;
}

form.addEventListener("submit", function (event) {
event.preventDefault();

if (validateForm()) {
feedback.textContent = "Thank you! Your form was validated successfully.";
form.reset();
}
});


