// 1. DATA (Keep this at the top so logic can find it)
const agencyConfig = {
  agencyName: "ADHERE",
  agencyLogoMain: "AD",
  agencyLogoSub: "HERE",
  agencyTagline: "WE CRAFT VISUAL STORIES.",
  copyrightNote: "© 2025 ADHERE CREATIVE. ALL RIGHTS RESERVED.",
  email: "hello@adhere.agency",
  socials: {
    instagram: "https://instagram.com/adhere",
    twitter: "https://x.com/adhere",
    youtube: "https://youtube.com/adhere",
  },
};

// 2. LOGIC
function loadAgencyData() {
  const data = agencyConfig;

  // Update Logo (Matches CSS classes for animation)
  document.querySelectorAll(".logo").forEach((l) => {
    l.innerHTML = `
      <span class="logo-main">${data.agencyLogoMain}</span>
      <span class="logo-sub">${data.agencyLogoSub}</span>
    `;
  });

  // Inject Social Links (Footer and Contact Page)
  const socialContainers = document.querySelectorAll(".social-links");
  socialContainers.forEach((container) => {
    container.innerHTML = `
      <a href="${data.socials.instagram}" target="_blank" class="social-link">
          <i class="fa-brands fa-instagram"></i>
      </a>
      <a href="${data.socials.twitter}" target="_blank" class="social-link">
          <i class="fa-brands fa-x-twitter"></i>
      </a>
      <a href="${data.socials.youtube}" target="_blank" class="social-link">
          <i class="fa-brands fa-youtube"></i>
      </a>
    `;
  });

  // Hero Tagline Logic (Home Page Only)
  const heroH1 = document.querySelector(".hero h1");
  if (heroH1) {
    heroH1.innerHTML = data.agencyTagline.replace(
      "VISUAL",
      `<span class="accent-text">VISUAL</span>`
    );
  }

  // Footer Copyright
  const footerP = document.querySelector("footer p");
  if (footerP) footerP.innerText = data.copyrightNote;

  // Contact Page Email
  const contactEmail = document.querySelector(".contact-info-item p");
  if (contactEmail && contactEmail.innerText.includes("hello@agency.com")) {
    contactEmail.innerText = data.email;
  }

  // Set Browser Tab Title
  document.title = `${data.agencyName} | Creative Agency`;
}

document.addEventListener("DOMContentLoaded", loadAgencyData);
