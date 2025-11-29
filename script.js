// Theme Toggle
let themeBtn = document.getElementById("theme-toggle");
if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
    themeBtn.textContent = document.body.classList.contains("dark") ? "Light Mode" : "Dark Mode";
  });

  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "Light Mode";
  }
}

// Search Function - SINGLE VERSION
function searchSite() {
  let input = document.getElementById("search-input");
  if (!input || !input.value.trim()) {
    showPopup("Please type something to search!");
    return;
  }
  
  let query = input.value.toLowerCase().trim();
  console.log("Searching for:", query); // Debugging ke liye
  
  const searchData = [
    { page: "index.html", keywords: ["home", "welcome", "articles", "learn", "Farah's Learning Studio", "main"], title: "Home Page" },
    { page: "courses.html", keywords: ["course", "all courses", "main course", "popular courses", "enroll"], title: "All Courses" },
    { page: "programming.course.html", keywords: ["programming", "coding", "html", "css", "javascript", "python", "web development", "code", "program", "developer"], title: "Programming Courses" },
    { page: "science.html", keywords: ["science", "physics", "chemistry", "biology", "experiment", "lab", "scientific", "science course", "biology", "chemistry", "physics"], title: "Science Courses" },
    { page: "design.html", keywords: ["design", "ui", "ux", "graphic", "figma", "photoshop", "illustrator", "web design", "user interface"], title: "Design Courses" },
    { page: "about.html", keywords: ["about", "mission", "vision", "offer", "team", "about us", "our story", "who we are"], title: "About Us" },
    { page: "contact.html", keywords: ["contact", "feedback", "email", "phone", "address", "rate", "get in touch", "contact us", "support"], title: "Contact" }
  ];
  
  let searchResults = searchData.filter(item => 
    item.keywords.some(keyword => query.includes(keyword))
  );
  
  if (searchResults.length > 0) {
    console.log("Found:", searchResults[0].title); 
    window.location.href = searchResults[0].page;
  } else {
    showPopup("No results found for: " + query);
  }
}

function showPopup(message) {
  let popup = document.createElement("div");
  popup.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: rgba(0,0,0,0.8);
    color: white;
    padding: 20px;
    border-radius: 10px;
    z-index: 10000;
  `;
  popup.textContent = message;
  
  document.body.appendChild(popup);
  
  setTimeout(() => {
    if (document.body.contains(popup)) {
      document.body.removeChild(popup);
    }
  }, 2000);
}

// Simple Slideshow Functionality
let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {
  showSlides(slideIndex += n);
}

function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("slide");
  let dots = document.getElementsByClassName("dot");
  
  if (n > slides.length) {slideIndex = 1}    
  if (n < 1) {slideIndex = slides.length}
  
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";  
  }
  
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  
  if (slides[slideIndex-1]) {
    slides[slideIndex-1].style.display = "block";  
  }
  
  if (dots[slideIndex-1]) {
    dots[slideIndex-1].className += " active";
  }
}

// Auto slide (optional)
setInterval(() => {
  plusSlides(1);
}, 5000);

// Courses Page Live Search
let coursesGrid = document.querySelector(".course-grid");
let courseSearchInput = document.getElementById("searchInput");
if (coursesGrid && courseSearchInput) {
  courseSearchInput.addEventListener("input", () => {
    let query = courseSearchInput.value.toLowerCase();
    coursesGrid.querySelectorAll(".course-card").forEach(course => {
      let title = course.querySelector("h3").textContent.toLowerCase();
      course.style.display = title.includes(query) ? "block" : "none";
    });
  });
}

// Feedback Rating
let stars = document.querySelectorAll(".star");
let rating = 0;
stars.forEach((star, index) => {
  star.addEventListener("click", () => {
    rating = index + 1;
    stars.forEach(s => s.classList.remove("selected"));
    for (let i = 0; i < rating; i++) stars[i].classList.add("selected");
  });
});

// Feedback Form
let feedbackForm = document.getElementById("feedbackForm");
if (feedbackForm) {
  feedbackForm.addEventListener("submit", e => {
    e.preventDefault();
    let name = document.getElementById("feedbackName").value.trim();
    let comments = document.getElementById("comments").value.trim();
    let message = document.getElementById("feedbackMessage");

    if (name && comments && rating > 0) {
      message.textContent = `Thanks, ${name}! You rated us ${rating} ⭐ and said: "${comments}"`;
      message.style.color = "green";
      feedbackForm.reset();
      stars.forEach(s => s.classList.remove("selected"));
      rating = 0;
    } else {
      message.textContent = "Please fill all fields and select a rating.";
      message.style.color = "red";
    }
  });
}

// Welcome Modal
let modal = document.getElementById("welcomeModal");
let closeBtn = document.querySelector(".close-btn");
let exploreBtn = document.getElementById("exploreBtn");
if (modal) {
  window.addEventListener("load", () => setTimeout(() => modal.style.display = "flex", 1500));
  if (closeBtn) closeBtn.addEventListener("click", () => modal.style.display = "none");
  if (exploreBtn) exploreBtn.addEventListener("click", () => modal.style.display = "none");
  window.addEventListener("click", e => { if (e.target === modal) modal.style.display = "none"; });
}

// Form Validation Functions
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function showError(input, message) {
  const formGroup = input.parentElement;
  const error = formGroup.querySelector('.error-message') || document.createElement('div');
  error.className = 'error-message';
  error.style.color = 'red';
  error.style.fontSize = '12px';
  error.textContent = message;
  
  if (!formGroup.querySelector('.error-message')) {
    formGroup.appendChild(error);
  }
  
  input.style.borderColor = 'red';
}

function clearError(input) {
  const formGroup = input.parentElement;
  const error = formGroup.querySelector('.error-message');
  if (error) {
    formGroup.removeChild(error);
  }
  input.style.borderColor = '';
}

// Enrollment Form
let enrollForm = document.getElementById("enrollForm");
if (enrollForm) {
  enrollForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    let isValid = true;
    const name = document.getElementById('enrollName');
    const email = document.getElementById('enrollEmail');
    const course = document.getElementById('courseSelect');
    
    // Clear previous errors
    clearError(name);
    clearError(email);
    clearError(course);
    
    // Name validation
    if (!name.value.trim()) {
      showError(name, 'Name is required');
      isValid = false;
    }
    
    // Email validation
    if (!email.value.trim()) {
      showError(email, 'Email is required');
      isValid = false;
    } else if (!validateEmail(email.value)) {
      showError(email, 'Please enter a valid email address');
      isValid = false;
    }
    
    // Course validation
    if (!course.value) {
      showError(course, 'Please select a course');
      isValid = false;
    }
    
    if (isValid) {
      const message = document.getElementById('enrollMessage');
      message.style.color = 'green';
      message.textContent = `Thank you, ${name.value}! You've successfully enrolled in ${course.value} course.`;
      enrollForm.reset();
    }
  });
}
// Read More Functionality
function toggleReadMore(button) {
  const articleContent = button.parentElement;
  const excerpt = articleContent.querySelector('.article-excerpt');
  const fullText = articleContent.querySelector('.article-full');
  
  if (fullText.style.display === 'none') {
    // Show full content
    fullText.style.display = 'block';
    excerpt.style.display = 'none';
    button.textContent = 'Read Less';
    button.classList.add('expanded');
  } else {
    // Hide full content
    fullText.style.display = 'none';
    excerpt.style.display = 'block';
    button.textContent = 'Read More';
    button.classList.remove('expanded');
  }
}