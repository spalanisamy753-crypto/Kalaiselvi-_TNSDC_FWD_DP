Creating a digital portfolio involves several steps. Below is a simple code structure for a digital portfolio using HTML, CSS, and JavaScript. This example includes basic sections: an introduction, about, projects, and contact.

---

HTML (index.html)

<!DOCTYPE html>

<html lang="en">

<head>

    <meta charset="UTF-8">

    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>My Digital Portfolio</title>

    <link rel="stylesheet" href="styles.css">

</head>

<body>

    <!-- Navigation Bar -->

    <nav>

        <ul>

            <li><a href="#home">Home</a></li>

            <li><a href="#about">About</a></li>

            <li><a href="#projects">Projects</a></li>

            <li><a href="#contact">Contact</a></li>

        </ul>

    </nav>

    <!-- Home Section -->

    <section id="home">

        <div class="intro">

            <h1>Welcome to My Portfolio</h1>

            <p>Hi, I'm [Your Name], a passionate web developer.</p>

            <button onclick="scrollToSection('about')">Learn More About Me</button>

        </div>

    </section>

    <!-- About Section -->

    <section id="about">

        <h2>About Me</h2>

        <p>I am a full-stack web developer with experience in building dynamic and responsive websites. I specialize in HTML, CSS, JavaScript, and React.</p>

        <img src="profile.jpg" alt="Profile Picture">

    </section>

    <!-- Projects Section -->

    <section id="projects">

        <h2>My Projects</h2>

        <div class="project-card">

            <h3>Project 1</h3>

            <p>A brief description of the first project goes here.</p>

            <button onclick="window.open('https://github.com/your-project1')">View on GitHub</button>

        </div>

        <div class="project-card">

            <h3>Project 2</h3>

            <p>A brief description of the second project goes here.</p>

            <button onclick="window.open('https://github.com/your-project2')">View on GitHub</button>

        </div>

    </section>

    <!-- Contact Section -->

    <section id="contact">

        <h2>Contact Me</h2>

        <form id="contact-form" onsubmit="handleSubmit(event)">

            <input type="text" id="name" placeholder="Your Name" required>

            <input type="email" id="email" placeholder="Your Email" required>

            <textarea id="message" placeholder="Your Message" required></textarea>

            <button type="submit">Send Message</button>

        </form>

    </section>

    <footer>

        <p>&copy; 2025 [Your Name]. All rights reserved.</p>

    </footer>

    <script src="script.js"></script>

</body>

</html>

---

CSS (styles.css)

* {

    margin: 0;

    padding: 0;

    box-sizing: border-box;

}

body {

    font-family: Arial, sans-serif;

    line-height: 1.6;

}

nav {

    background-color: #333;

    color: white;

    padding: 1rem;

}

nav ul {

    list-style: none;

    display: flex;

    justify-content: center;

}

nav ul li {

    margin: 0 20px;

}

nav ul li a {

    color: white;

    text-decoration: none;

    font-size: 18px;

}

section {

    padding: 50px;

    margin: 50px 0;

}

h2 {

    font-size: 2rem;

    margin-bottom: 20px;

}

.project-card {

    border: 1px solid #ccc;

    padding: 20px;

    margin: 10px 0;

}

.project-card button {

    background-color: #333;

    color: white;

    border: none;

    padding: 10px;

    cursor: pointer;

    font-size: 1rem;

}

.project-card button:hover {

    background-color: #555;

}

footer {

    background-color: #333;

    color: white;

    text-align: center;

    padding: 20px;

}

form input, form textarea {

    width: 100%;

    padding: 10px;

    margin: 10px 0;

    border: 1px solid #ccc;

    border-radius: 5px;

}

form button {

    background-color: #333;

    color: white;

    padding: 10px 20px;

    border: none;

    cursor: pointer;

}

form button:hover {

    background-color: #555;

}

#home {

    background-color: #f4f4f4;

    text-align: center;

    padding: 100px 20px;

}

#home h1 {

    font-size: 3rem;

    margin-bottom: 20px;

}

#home p {

    font-size: 1.5rem;

    margin-bottom: 30px;

}

#about img {

    width: 150px;

    height: 150px;

    border-radius: 50%;

    margin-top: 20px;

}

---

JavaScript (script.js)

// Smooth scrolling for Learn More button

function scrollToSection(sectionId) {

    const section = document.getElementById(sectionId);

    window.scrollTo({

        top: section.offsetTop - 50,

        behavior: 'smooth'

    });

}

// Handle form submission

function handleSubmit(event) {

    event.preventDefault();

    const name = document.getElementById('name').value;

    const email = document.getElementById('email').value;

    const message = document.getElementById('message').value;

    if (name && email && message) {

        alert('Thank you for your message! I will get back to you soon.');

        document.getElementById('contact-form').reset();

    } else {

        alert('Please fill in all the fields.');

    }

}



