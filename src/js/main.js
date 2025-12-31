const agencyConfig = {
  agencyName: "ADHERE",
  logoMain: "AD",
  logoSub: "HERE",
  tagline: "WE CRAFT VISUAL STORIES.",
  copyright: "© 2025 ADHERE CREATIVE. ALL RIGHTS RESERVED.",
  socials: {
    instagram: "https://instagram.com/adhere",
    twitter: "https://x.com/adhere",
    youtube: "https://youtube.com/adhere",
  },
};

function initApp() {
  const d = agencyConfig;

  // Logo
  document.querySelectorAll(".logo").forEach((el) => {
    el.innerHTML = `<span class="logo-main">${d.logoMain}</span><span class="logo-sub">${d.logoSub}</span>`;
  });

  // Socials
  document.querySelectorAll(".social-links").forEach((container) => {
    container.innerHTML = `
      <a href="${d.socials.instagram}" target="_blank" class="social-icon"><i class="fa-brands fa-instagram"></i></a>
      <a href="${d.socials.twitter}" target="_blank" class="social-icon"><i class="fa-brands fa-x-twitter"></i></a>
      <a href="${d.socials.youtube}" target="_blank" class="social-icon"><i class="fa-brands fa-youtube"></i></a>
    `;
  });

  // Tagline
  const h1 = document.querySelector(".hero-title");
  if (h1)
    h1.innerHTML = d.tagline.replace(
      "VISUAL",
      `<span class="text-accent">VISUAL</span>`
    );

  // Footer
  const footerText = document.querySelector(".footer-text");
  if (footerText) footerText.innerText = d.copyright;
}

document.addEventListener("DOMContentLoaded", initApp);
