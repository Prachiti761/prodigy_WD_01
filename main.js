// Global variables
let isTrailerOpen = false
const formData = {
  name: "",
  email: "",
  phone: "",
  tickets: 1,
}

// Initialize the page
document.addEventListener("DOMContentLoaded", () => {
  initializeNavbar()
  initializeBookingForm()
  setMinDate()
  updateTotalPrice()
})

// Navbar scroll effect
function initializeNavbar() {
  const navbar = document.getElementById("navbar")

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled")
    } else {
      navbar.classList.remove("scrolled")
    }
  })
}

// Smooth scroll to sections
function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }
}

// Trailer modal functions
function openTrailer() {
  const modal = document.getElementById("trailerModal")
  const video = document.getElementById("trailerVideo")

  modal.classList.add("active")
  video.src = "https://www.youtube.com/embed/6ZfuNTqbHE8?autoplay=1"
  isTrailerOpen = true

  // Prevent body scroll
  document.body.style.overflow = "hidden"
}

function closeTrailer() {
  const modal = document.getElementById("trailerModal")
  const video = document.getElementById("trailerVideo")

  modal.classList.remove("active")
  video.src = ""
  isTrailerOpen = false

  // Restore body scroll
  document.body.style.overflow = "auto"
}

// Close modal when clicking outside
document.getElementById("trailerModal").addEventListener("click", function (e) {
  if (e.target === this) {
    closeTrailer()
  }
})

// Close modal with Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && isTrailerOpen) {
    closeTrailer()
  }
})

// Booking form functionality
function initializeBookingForm() {
  const form = document.getElementById("bookingForm")
  const ticketsSelect = document.getElementById("tickets")

  // Update total price when tickets change
  ticketsSelect.addEventListener("change", updateTotalPrice)

  // Handle form submission
  form.addEventListener("submit", handleBooking)
}

function updateTotalPrice() {
  const tickets = document.getElementById("tickets").value
  const totalPrice = tickets * 15
  document.getElementById("totalPrice").textContent = totalPrice
}

function setMinDate() {
  const dateInput = document.getElementById("date")
  const today = new Date().toISOString().split("T")[0]
  dateInput.min = today
}

function handleBooking(e) {
  e.preventDefault()

  // Get form data
  const name = document.getElementById("name").value
  const email = document.getElementById("email").value
  const phone = document.getElementById("phone").value
  const tickets = document.getElementById("tickets").value
  const date = document.getElementById("date").value
  const showtime = document.getElementById("showtime").value

  // Validate form
  if (!name || !email || !phone || !date || !showtime) {
    alert("Please fill in all fields")
    return
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address")
    return
  }

  // Phone validation (basic)
  const phoneRegex = /^[\d\s\-+$$$$]+$/
  if (!phoneRegex.test(phone) || phone.length < 10) {
    alert("Please enter a valid phone number")
    return
  }

  // Calculate total price
  const totalPrice = tickets * 15

  // Show confirmation
  const confirmationMessage = `
🎬 Booking Confirmed! 🎬

Movie: Avengers: Infinity War
Name: ${name}
Email: ${email}
Phone: ${phone}
Tickets: ${tickets}
Date: ${date}
Showtime: ${showtime}
Total Price: $${totalPrice}

Thank you for booking with Marvel Cinemas!
You will receive a confirmation email shortly.
    `

  alert(confirmationMessage)

  // Reset form
  document.getElementById("bookingForm").reset()
  updateTotalPrice()

  // Add booking animation
  const submitButton = document.querySelector(".btn-book-now")
  submitButton.style.background = "linear-gradient(45deg, #10b981, #059669)"
  submitButton.textContent = "✅ Booking Confirmed!"

  setTimeout(() => {
    submitButton.style.background = "linear-gradient(45deg, #2563eb, #8b5cf6)"
    submitButton.innerHTML = '🎫 Book Now - $<span id="totalPrice">15</span>'
    updateTotalPrice()
  }, 3000)
}

// Add scroll animations
function addScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  // Observe all cards and sections
  const animatedElements = document.querySelectorAll(
    ".theatre-card, .movie-card, .event-card, .sport-card, .offer-card",
  )
  animatedElements.forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(30px)"
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(el)
  })
}

// Initialize scroll animations after page load
window.addEventListener("load", addScrollAnimations)

// Add hover sound effects (optional)
function addHoverEffects() {
  const buttons = document.querySelectorAll(".btn, .nav-link, .genre-tag")

  buttons.forEach((button) => {
    button.addEventListener("mouseenter", function () {
      this.style.transform = "scale(1.05)"
    })

    button.addEventListener("mouseleave", function () {
      this.style.transform = "scale(1)"
    })
  })
}

// Initialize hover effects
addHoverEffects()

// Parallax effect for hero section
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const heroImage = document.querySelector(".hero-image")

  if (heroImage) {
    const speed = scrolled * 0.5
    heroImage.style.transform = `translateY(${speed}px)`
  }
})

// Mobile menu toggle (if needed)
function toggleMobileMenu() {
  const navLinks = document.querySelector(".nav-links")
  navLinks.classList.toggle("mobile-active")
}

// Add loading animation
window.addEventListener("load", () => {
  document.body.classList.add("loaded")
})