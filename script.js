const btn = document.getElementById("colorBtn");
const sidebar = document.getElementById("sidebar");
const toggleBtn = document.getElementById("sidebarToggle");
const mainTitle = document.getElementById("mainTitle");
const mainSubtitle = document.getElementById("mainSubtitle");
const mainContent = document.getElementById("mainContent");

const homeData = {
    title: "Welcome to Cognifyz",
    subtitle: "Where Data Meets Intelligence",
    content: `
    <img src="cogn.jpeg" alt="Data Intelligence">
    <p>
        At Cognifyz, we specialize in delivering innovative web solutions powered by the latest 
        technologies. Whether it’s creating dynamic websites, integrating APIs, or building 
        responsive designs, our mission is to turn your ideas into reality.
    </p>
    <p>
        Our team blends creativity with technical expertise to ensure every project is both 
        functional and visually appealing. Explore our services and see how we can transform 
        your digital presence.
    </p>
    `
};

const colors = ["#fce4ec", "#e3f2fd", "#e8f5e9", "#fff3e0", "#f3e5f5", "#fffde7"];

const contentData = {
    about: {
        title: "About Us",
        subtitle: "Who We Are",
        content: `
            <p>At Cognifyz, we believe in the power of data to shape the future. Our mission is to transform raw information into meaningful insights that drive smarter decisions, fuel innovation, and create lasting impact.
            We specialize in AI, machine learning, and data-driven solutions, delivering intelligent tools and platforms that help businesses thrive in the digital age. From predictive analytics to process automation, our solutions empower organizations to work smarter, faster, and more efficiently.
            Our team blends technical expertise with creative problem-solving, ensuring every project delivers measurable results. Guided by innovation, collaboration, and integrity, Cognifyz stands as a trusted partner in the journey toward digital transformation.</p>
            <img src="AboutUs.png" alt="About Us">
        `
    },
    mission: {
        title: "Our Mission",
        subtitle: "Empowering Innovation",
        content: `
            <p>To empower businesses and individuals with data-driven intelligence that transforms decision-making, drives innovation, and unlocks new opportunities.
             We strive to bridge the gap between raw data and actionable insights by delivering cutting-edge AI solutions, intuitive tools, and unmatched expertise—ensuring our clients stay ahead in an ever-evolving digital world.</p>
            <img src="OurMission.png" alt="Our Mission">
        `
    },
    services: {
        title: "Our Services",
        subtitle: "What We Offer",
        content: `
            <p> AI & Machine Learning Solutions – Custom models for prediction, automation, and intelligent decision-making.
                    Data Analytics & Visualization – Transforming complex datasets into clear, actionable insights with interactive dashboards.
                    Predictive Analytics – Forecasting trends, behaviors, and outcomes to plan ahead with confidence.
                    Custom Software Development – Tailored applications designed to meet unique business needs.</p>
            <img src="Service.webp" alt="Service">
        `
    },
    contact: {
        title: "Contact Us",
        subtitle: "We’d love to hear from you!",
        content: `
            <div class="contact-container">
                <form id="contactForm" class="contact-form">
                    <label for="name"><strong>Name</strong></label>
                    <input type="text" id="name" placeholder="Enter your name">
                    <div class="error" id="nameError"></div>

                    <label for="email"><strong>Email</strong></label>
                    <input type="email" id="email" placeholder="Enter your email">
                    <div class="error" id="emailError"></div>

                    <label for="message"><strong>Message</strong></label>
                    <textarea id="message" placeholder="Enter your message"></textarea>
                    <div class="error" id="messageError"></div>

                    <button type="submit">Send Message</button>
                </form>
            </div>
        `
    },
    api: {
        title: "Latest Posts",
        subtitle: "Fetched from JSONPlaceholder API",
        content: `<div id="apiContent"><p>Loading posts...</p></div>`
    }
};


let colorChangeInterval = null;


setInterval(() => {
    document.body.style.background = getRandomGradient();
}, 1400); 



function getRandomGradient() {
    const colors = [
        "#FFDEE9", "#B5FFFC", "#FFF6E0", "#E7FFDE",
        "#FFD6E8", "#E0C3FC", "#D4FCF0", "#FFF3E6",
        "#E6F0FF", "#FFE6F7", "#E8FFD6", "#F0E6FF"
    ];
    const color1 = colors[Math.floor(Math.random() * colors.length)];
    const color2 = colors[Math.floor(Math.random() * colors.length)];
    const color3 = colors[Math.floor(Math.random() * colors.length)];
    const color4 = colors[Math.floor(Math.random() * colors.length)];
    const color5 = colors[Math.floor(Math.random() * colors.length)];
    const color6 = colors[Math.floor(Math.random() * colors.length)];
    const color7 = colors[Math.floor(Math.random() * colors.length)];
    const color8 = colors[Math.floor(Math.random() * colors.length)];  
return `
    radial-gradient(circle at center, ${color1} 0%, transparent 50%),
    radial-gradient(circle at center, ${color2} 20%, ${color3} 80%, ${color4} 100%),
    radial-gradient(circle at center, ${color5} 0%, transparent 50%),
    radial-gradient(circle at center, ${color6} 20%, ${color7} 80%, ${color8} 100%)
`;
}



toggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("open");

    if (!sidebar.classList.contains("open")) {
        mainTitle.textContent = homeData.title;
        mainSubtitle.textContent = homeData.subtitle;
        mainContent.innerHTML = homeData.content;
    }
});


document.querySelectorAll(".accordion-btn").forEach(button => {
    button.addEventListener("click", () => {
        const type = button.getAttribute("data-content");
        if (contentData[type]) {
            mainTitle.textContent = contentData[type].title;
            mainSubtitle.textContent = contentData[type].subtitle;
            mainContent.innerHTML = contentData[type].content;

            if (type === "contact") {
                attachFormValidation();
            }
            if (type === "api") {
                loadAPIData();
            }
        }
    });
});


function attachFormValidation() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        let valid = true;

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        document.getElementById("nameError").textContent = "";
        document.getElementById("emailError").textContent = "";
        document.getElementById("messageError").textContent = "";

        if (name === "") {
            document.getElementById("nameError").textContent = "Name is required";
            valid = false;
        }

        if (email === "" || !/\S+@\S+\.\S+/.test(email)) {
            document.getElementById("emailError").textContent = "Valid email is required";
            valid = false;
        }

        if (message === "") {
            document.getElementById("messageError").textContent = "Message cannot be empty";
            valid = false;
        }

        if (valid) {
            alert("Form submitted successfully!");
            form.reset();
        }
    });
}


async function loadAPIData() {
    const apiContainer = document.getElementById("apiContent");
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
        const data = await res.json();
        apiContainer.innerHTML = data.map(post => `
            <div style="border:1px solid #ccc; padding:10px; margin:10px; border-radius:6px; text-align:left;">
                <h4>${post.title}</h4>
                <p>${post.body}</p>
            </div>
        `).join("");
    } catch (error) {
        apiContainer.innerHTML = `<p style="color:red;">Error fetching posts</p>`;
    }
}








