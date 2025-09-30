const API_URL = "https://api.npoint.io/7c738b4dcf6d90e2f1b4";

const servicesContainer = document.querySelector(".sec-core-services-wrapper");
const testimonialsContainer = document.querySelector(".sec-testimonials-wrapper-speaches");

fetch(API_URL)
  .then(response => response.json())
  .then(data => {
    // ---------- Servicios ----------
    servicesContainer.innerHTML = "";
    data.services.forEach(service => {
      const card = document.createElement("div");
      card.classList.add("card");
      card.innerHTML = `
        <img src="${service.img}" alt="${service.title}">
        <h3>${service.title}</h3>
        <p>${service.description}</p>
      `;
      servicesContainer.appendChild(card);
    });

    // ---------- Testimonios ----------
    testimonialsContainer.innerHTML = "";
    data.testimonials.forEach(testimonial => {
      const card = document.createElement("div");
      card.classList.add("card");
      card.innerHTML = `
        <blockquote>"${testimonial.quote}"</blockquote>
        <img src="${testimonial.img}" alt="client">
        <p>${testimonial.author}</p>
      `;
      testimonialsContainer.appendChild(card);
    });
  })
  .catch(error => console.error("Error al cargar la API:", error));

