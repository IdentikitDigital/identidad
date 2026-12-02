
(async () => {
  const root = document.querySelector("[data-card-root]");
  if (!root) return;

  const esc = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);

  const validUrl = (value) => {
    try {
      const url = new URL(value, window.location.href);
      return ["http:", "https:", "mailto:", "tel:"].includes(url.protocol)
        ? url.href
        : "";
    } catch {
      return "";
    }
  };

  const icons = {
    linkedin: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d="M5.2 3.5a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4ZM3.3 9h3.8v12H3.3V9Zm6.2 0h3.6v1.6h.1A4 4 0 0 1 16.8 8c3.9 0 4.6 2.5 4.6 5.7V21h-3.8v-6.5c0-1.6 0-3.6-2.2-3.6s-2.5 1.7-2.5 3.5V21H9.5V9Z"/>
      </svg>`,
    whatsapp: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L3 20l1.2-4.9a8.2 8.2 0 1 1 16-3.4Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M8.4 7.7c-.3-.6-.6-.6-.9-.6h-.7c-.3 0-.7.1-.9.5-.3.4-1.1 1.1-1.1 2.6s1.1 3 1.3 3.2c.2.2 2.1 3.3 5.1 4.5 2.5 1 3 .8 3.6.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.1-1.4-.1-.1-.3-.2-.7-.4l-2.1-1c-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.1-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-.9-2.1Z" fill="currentColor" transform="translate(2 0) scale(.83)"/>
      </svg>`,
    mail: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/>
        <path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
    phone: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 3h3l1.5 4.5-2 1.7a15 15 0 0 0 5.3 5.3l1.7-2L21 14v3c0 1.1-.9 2-2 2C10.2 19 5 13.8 5 5c0-1.1.9-2 2-2Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
    facebook: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2v2.2H7.7V13h2.7v8h3.1Z"/>
      </svg>`,
    instagram: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/>
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/>
        <circle cx="17.5" cy="6.7" r="1.1" fill="currentColor"/>
      </svg>`,
    tiktok: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d="M15 3h3c.2 2 1.3 3.5 3 4v3.1a8 8 0 0 1-3-.9v6.2a5.8 5.8 0 1 1-5.8-5.8c.4 0 .8 0 1.2.1v3.2a2.7 2.7 0 1 0 1.6 2.5V3Z"/>
      </svg>`,
    x: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d="M18.9 3H22l-6.8 7.8L23 21h-6.1l-4.8-6.3L6.6 21H3.5l7.3-8.4L3 3h6.3l4.3 5.8L18.9 3Zm-1.1 16h1.7L8.2 4.9H6.4L17.8 19Z"/>
      </svg>`,
    youtube: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d="M23 7.1a3 3 0 0 0-2.1-2.2C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.2c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.2 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9ZM9.7 15.5v-7l6 3.5-6 3.5Z"/>
      </svg>`,
    flickr: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="7" cy="12" r="4" fill="currentColor"/>
        <circle cx="17" cy="12" r="4" fill="currentColor" opacity=".65"/>
      </svg>`
  };

  const iconFor = (name) => icons[name] || icons.mail;

  try {
    const response = await fetch("datos.json");
    if (!response.ok) throw new Error("No se pudo cargar datos.json");

    const data = await response.json();

    const themes = ["ejecutivo", "corporativo", "creativo", "comercial"];
    const theme = themes.includes(data.tema) ? data.tema : "ejecutivo";

    document.body.classList.add("card-page", `tema-${theme}`);

    // Redes sociales: solo aparecen si tienen una dirección válida.
    const socialItems = (data.redes || [])
      .filter(item => item.nombre && validUrl(item.url))
      .map(item => {
        const key = String(item.nombre).toLowerCase().replace(/\s+/g, "");
        const iconKey = key === "linkedin" ? "linkedin"
          : key === "instagram" ? "instagram"
          : key === "facebook" ? "facebook"
          : key === "whatsapp" ? "whatsapp"
          : key === "tiktok" ? "tiktok"
          : key === "x" ? "x"
          : key === "youtube" ? "youtube"
          : key === "flickr" ? "flickr"
          : "mail";

        return {
          name: item.nombre,
          icon: iconKey,
          url: validUrl(item.url)
        };
      });

    // Datos de contacto: cada canal aparece solo si tiene contenido.
    const contact = data.contacto || {};
    const contactItems = [];

    const whatsapp = String(contact.whatsapp || "").replace(/\D/g, "");
    const phone = String(contact.telefono || "").trim();
    const email = String(contact.correo || "").trim();

    if (whatsapp) {
      contactItems.push({
        name: "WhatsApp",
        icon: "whatsapp",
        url: `https://wa.me/${whatsapp}`
      });
    }

    if (phone) {
      const phoneUrl = phone.replace(/[^\d+]/g, "");
      if (phoneUrl) {
        contactItems.push({
          name: "Teléfono",
          icon: "phone",
          url: `tel:${phoneUrl}`
        });
      }
    }

    if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      contactItems.push({
        name: "Correo",
        icon: "mail",
        url: `mailto:${email}`
      });
    }

    // Se integran redes y contactos en una sola cuadrícula.
    const allChannels = [...socialItems, ...contactItems];

    const channelsHTML = allChannels.map(item => `
      <a class="channel-link"
         href="${esc(item.url)}"
         target="${item.url.startsWith("tel:") || item.url.startsWith("mailto:") ? "_self" : "_blank"}"
         rel="noopener noreferrer"
         aria-label="${esc(item.name)}">
        <span class="channel-icon">${iconFor(item.icon)}</span>
        <span class="channel-name">${esc(item.name)}</span>
      </a>
    `).join("");

    // Servicios: se ocultan si nombre y descripción están vacíos.
    const services = (data.servicios || []).filter(item =>
      String(item.nombre || "").trim() ||
      String(item.descripcion || "").trim()
    );

    const servicesHTML = services.map(item => `
      <div class="item">
        ${String(item.nombre || "").trim()
          ? `<strong>${esc(item.nombre)}</strong>` : ""}
        ${String(item.descripcion || "").trim()
          ? `<p>${esc(item.descripcion)}</p>` : ""}
      </div>
    `).join("");

    // Guardar contacto solo cuando exista algún dato.
    const hasContact = Boolean(phone || whatsapp || email);

    const saveContactHTML = hasContact
      ? `<a class="action-button" href="contacto.vcf" download>
           Guardar contacto
         </a>`
      : "";

    root.innerHTML = `
      <main class="card-shell">

        ${data.logo && validUrl(data.logo)
          ? `<img class="brand-logo" src="${esc(validUrl(data.logo))}" alt="Logotipo">`
          : ""}

        <img
          class="profile-photo"
          src="${esc(validUrl(data.foto || "foto.svg"))}"
          alt="${esc(data.nombre || "Foto de perfil")}"
          onerror="this.onerror=null;this.src='foto.svg';"
        >

        <h1 class="profile-name">${esc(data.nombre || "")}</h1>

        ${String(data.cargo || "").trim()
          ? `<p class="profile-role">${esc(data.cargo)}</p>` : ""}

        ${String(data.descripcion || "").trim()
          ? `<p class="profile-description">${esc(data.descripcion)}</p>` : ""}

        ${String(data.ubicacion || "").trim()
          ? `<p class="profile-location">${esc(data.ubicacion)}</p>` : ""}

        <div class="accent-line"></div>

        ${allChannels.length
          ? `
            <section class="channels-section">
              <h2 class="section-title">Conecta conmigo</h2>
              <nav class="channels-grid" aria-label="Redes y contacto">
                ${channelsHTML}
              </nav>
            </section>
          ` : ""}

        ${saveContactHTML
          ? `
            <section class="contact-save-section">
              <h2 class="section-title">Contacto</h2>
              <div class="action-list">${saveContactHTML}</div>
            </section>
          ` : ""}

        ${services.length
          ? `
            <section class="services-section">
              <h2 class="section-title">Servicios</h2>
              <div class="item-list">${servicesHTML}</div>
            </section>
          ` : ""}

        <footer class="card-footer">
          <strong>${esc(data.nombre || "")}</strong>
          ${String(data.lema || "").trim()
            ? `<p>${esc(data.lema)}</p>` : ""}
          © ${new Date().getFullYear()} · ${esc(data.marca || "Identidad Digital")}
        </footer>

      </main>
    `;

  } catch (error) {
    console.error(error);
    root.innerHTML = `
      <main class="card-shell">
        <p>No se pudo cargar la información de esta tarjeta.</p>
        <p>Verifica que datos.json esté correctamente configurado.</p>
      </main>
    `;
  }
})();
