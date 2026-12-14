/* =========================================================
   PORTFOLIO CUSTOMIZATION
   1) Update personal links and WhatsApp number below.
   2) Edit the projects array to add your real portfolio work.
   3) Replace sample testimonials before publishing.
   ========================================================= */
const SITE_CONFIG = {
  // International format digits only. Example Pakistan: 923001234567
  whatsappNumber: "YOUR_WHATSAPP_NUMBER_WITH_COUNTRY_CODE",
  whatsappMessage: "Hello! I visited your portfolio website and would like to discuss a project with you."
};

// SAMPLE PROJECTS: These are layout placeholders, not claimed client work.
// Replace title, description, tools, image, category, and url with real project data.
const projects = [
  {id:1,title:"Modern Shopify Store Concept",category:"shopify",label:"Shopify Development",description:"A sample e-commerce storefront concept focused on clear product presentation, responsive layouts, and a smooth shopping journey.",tools:["Shopify","Liquid","Theme Customization"],image:"images/projects/project-1.svg",url:"#"},
  {id:2,title:"Fashion E-commerce Experience",category:"shopify",label:"Shopify Development",description:"A placeholder fashion-store project card. Add your actual store screenshots, scope, and verified project details here.",tools:["Shopify","Responsive UI","Apps"],image:"images/projects/project-2.svg",url:"#"},
  {id:3,title:"SEO Audit & Optimization",category:"seo",label:"SEO Project",description:"A sample SEO case-study layout for explaining a technical audit, on-page improvements, and the work completed. Do not add unverified outcomes.",tools:["Technical SEO","On-Page SEO","Search Console"],image:"images/projects/project-3.svg",url:"#"},
  {id:4,title:"Organic Search Strategy",category:"seo",label:"SEO Project",description:"Use this card to present a real SEO engagement, including the starting challenge, actions taken, and evidence-backed outcomes.",tools:["Keyword Research","Content SEO","Analytics"],image:"images/projects/project-4.svg",url:"#"},
  {id:5,title:"Meta Campaign Creative Set",category:"meta",label:"Meta Ads",description:"A sample advertising project layout. Replace with campaign creative, objectives, audience approach, and results you are allowed to share.",tools:["Meta Ads","Creative Strategy","Audience Research"],image:"images/projects/project-5.svg",url:"#"},
  {id:6,title:"Retargeting Campaign Plan",category:"meta",label:"Meta Ads",description:"A placeholder for a real campaign case study. Only publish verified performance data and respect client confidentiality.",tools:["Pixel","Retargeting","Campaign Optimization"],image:"images/projects/project-6.svg",url:"#"}
];

const projectGrid = document.getElementById("projectGrid");
const modalElement = document.getElementById("projectModal");
const projectModal = window.bootstrap ? new bootstrap.Modal(modalElement) : null;

function renderProjects(filter = "all") {
  const visibleProjects = projects.filter(project => filter === "all" || project.category === filter);
  projectGrid.innerHTML = visibleProjects.map(project => `
    <div class="col-md-6 col-lg-4">
      <article class="project-card">
        <div class="project-image">
          <img src="${project.image}" alt="${project.title} sample project placeholder" loading="lazy">
          <span class="project-type">${project.label}</span>
        </div>
        <div class="project-content">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <div class="project-tools">${project.tools.map(tool => `<span>${tool}</span>`).join("")}</div>
          <div class="project-actions">
            <a href="${project.url}" ${project.url !== "#" ? 'target="_blank" rel="noopener"' : 'aria-label="Project link placeholder"'}>View Project <i class="bi bi-arrow-up-right"></i></a>
            <button type="button" data-project-id="${project.id}">View Details <i class="bi bi-arrow-right"></i></button>
          </div>
        </div>
      </article>
    </div>`).join("");
}
renderProjects();

document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    renderProjects(button.dataset.filter);
  });
});

projectGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-project-id]");
  if (!button) return;
  const project = projects.find(item => item.id === Number(button.dataset.projectId));
  if (!project) return;
  document.getElementById("modalImage").src = project.image;
  document.getElementById("modalImage").alt = `${project.title} sample placeholder`;
  document.getElementById("modalCategory").textContent = project.label;
  document.getElementById("projectModalTitle").textContent = project.title;
  document.getElementById("modalDescription").textContent = project.description;
  document.getElementById("modalTools").innerHTML = project.tools.map(tool => `<span>${tool}</span>`).join("");
  const link = document.getElementById("modalLink");
  link.href = project.url;
  link.style.display = project.url === "#" ? "none" : "inline-block";
  if (projectModal) projectModal.show();
});

const testimonials = [
  {quote:"“Add a genuine client testimonial here. Keep the feedback accurate and get permission before publishing.”",name:"Sample Client",role:"Placeholder · Replace before publishing"},
  {quote:"“Replace this sample with real feedback from a customer, including only details they have approved you to share.”",name:"Client Name",role:"Real role or business · Add with permission"}
];
let testimonialIndex = 0;
function showTestimonial() {
  const item = testimonials[testimonialIndex];
  document.getElementById("testimonialText").textContent = item.quote;
  document.getElementById("testimonialName").textContent = item.name;
  document.getElementById("testimonialRole").textContent = item.role;
  document.getElementById("testimonialCount").textContent = `${String(testimonialIndex + 1).padStart(2,"0")} / ${String(testimonials.length).padStart(2,"0")}`;
}
document.getElementById("testimonialPrev").addEventListener("click", () => {testimonialIndex=(testimonialIndex-1+testimonials.length)%testimonials.length;showTestimonial();});
document.getElementById("testimonialNext").addEventListener("click", () => {testimonialIndex=(testimonialIndex+1)%testimonials.length;showTestimonial();});
showTestimonial();

// Sticky navbar and active section link
const nav = document.getElementById("siteNav");
const navLinks = [...document.querySelectorAll(".nav-link")];
function updateNav() {
  nav.classList.toggle("scrolled", window.scrollY > 30);
  let current = "home";
  document.querySelectorAll("main section[id]").forEach(section => {
    if (window.scrollY >= section.offsetTop - 150) current = section.id;
  });
  navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${current}`));
}
window.addEventListener("scroll", updateNav, {passive:true});
updateNav();

// Close mobile menu after selecting a link
document.querySelectorAll("#mainNav .nav-link, #mainNav .btn-nav").forEach(link => {
  link.addEventListener("click", () => {
    const menu = document.getElementById("mainNav");
    if (menu.classList.contains("show") && window.bootstrap) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
});

// Subtle reveal-on-scroll animation
const revealTargets = document.querySelectorAll(".section-heading,.service-card,.project-card,.skill-panel,.process-card,.testimonial-shell,.about-image-wrap,.contact-form");
revealTargets.forEach(element => element.classList.add("reveal"));
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {entry.target.classList.add("visible");observer.unobserve(entry.target);}
    });
  }, {threshold:0.12});
  revealTargets.forEach(element => observer.observe(element));
} else revealTargets.forEach(element => element.classList.add("visible"));

// Contact form: browser-side validation only; no message is transmitted.
const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", event => {
  event.preventDefault();
  const feedback = document.getElementById("formFeedback");
  feedback.className = "form-feedback";
  if (!contactForm.checkValidity()) {
    contactForm.classList.add("was-validated");
    feedback.textContent = "Please complete the required fields with valid information.";
    feedback.classList.add("error");
    contactForm.reportValidity();
    return;
  }
  feedback.textContent = "Your details look valid. This demo form is not connected to email yet — connect a form service to receive submissions.";
  feedback.classList.add("success");
  contactForm.classList.remove("was-validated");
});

// WhatsApp click-to-chat: update SITE_CONFIG.whatsappNumber before publishing.
const whatsappButton = document.getElementById("whatsappButton");
const phone = SITE_CONFIG.whatsappNumber.replace(/\D/g, "");
const whatsappReady = phone.length >= 8 && !phone.includes("YOUR");
whatsappButton.href = whatsappReady
  ? `https://wa.me/${phone}?text=${encodeURIComponent(SITE_CONFIG.whatsappMessage)}`
  : "https://www.whatsapp.com/";
whatsappButton.addEventListener("click", event => {
  if (!whatsappReady) {
    event.preventDefault();
    alert("Please add your WhatsApp number in js/script.js first.");
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
