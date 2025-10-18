// Menu Mobile Toggle
const menuToggle = document.getElementById("menuToggle")
const navLinks = document.getElementById("navLinks")

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active")

    // Animação do ícone do menu
    if (navLinks.classList.contains("active")) {
      menuToggle.textContent = "✕"
    } else {
      menuToggle.textContent = "☰"
    }
  })

  // Fechar menu ao clicar em um link
  const links = navLinks.querySelectorAll("a")
  links.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active")
      menuToggle.textContent = "☰"
    })
  })

  // Fechar menu ao clicar fora
  document.addEventListener("click", (e) => {
    if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
      navLinks.classList.remove("active")
      menuToggle.textContent = "☰"
    }
  })
}

// Scroll suave para âncoras
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href")

    // Não aplicar scroll suave para links de reserva
    if (href === "#reservar" || href === "#contato") {
      e.preventDefault()
      const target = document.querySelector(href)
      if (target) {
        const headerOffset = 100
        const elementPosition = target.getBoundingClientRect().top
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        })
      }
    }
  })
})

// Animação de entrada dos cards ao scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "0"
      entry.target.style.transform = "translateY(20px)"

      setTimeout(() => {
        entry.target.style.transition = "opacity 0.6s ease, transform 0.6s ease"
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }, 100)

      observer.unobserve(entry.target)
    }
  })
}, observerOptions)

// Observar todos os cards
document.querySelectorAll(".card, .gallery-item").forEach((card) => {
  observer.observe(card)
})

// Header transparente ao scroll
let lastScroll = 0
const header = document.querySelector(".header")

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset

  if (currentScroll > 100) {
    header.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.1)"
  } else {
    header.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.05)"
  }

  lastScroll = currentScroll
})

// Galeria - Modal de imagem (opcional)
const galleryItems = document.querySelectorAll(".gallery-item")

galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    const img = item.querySelector("img")
    if (img) {
      // Aqui você pode adicionar um modal para visualizar a imagem em tamanho maior
      console.log("Imagem clicada:", img.src)
    }
  })
})
