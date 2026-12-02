
(async () => {
  "use strict";

  const root = document.querySelector("[data-card-root]");
  if (!root) return;

  // Escapar texto para evitar interpretar contenido como HTML.
  const esc = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);

  // Resolver rutas locales y validar enlaces.
  const safe = (value) => {
    if (!value) return "";

    try {
      const url = new URL(String(value), document.baseURI);

      const allowed = [
        "http:",
        "https:",
        "file:",
        "mailto:",
        "tel:"
      ];

      return allowed.includes(url.protocol) ? url.href : "";
    } catch {
      return "";
    }
  };

  // Crear enlaces seguros para fotografías y logotipos.
  const imagePath = (value, fallback = "foto.svg") => {
    return safe(value || fallback);
  };

  try {
    // Cargar los datos del cliente.
    const response = await fetch("datos.json", {
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error("No se pudo cargar datos.json");
    }

    const data = await response.json();

    // Aplicar plantilla visual.
    const themes = [
      "ejecutivo",
      "corporativo",
      "creativo",
      "comercial"
    ];

    const theme = themes.includes(data.tema)
      ? data.tema
      : "ejecutivo";

    document.body.classList.add(
      "card-page",
      `tema-${theme}`
    );

    // Preparar fotografía.
    const photo = imagePath(data.foto, "foto.svg");

    // Preparar logotipo.
    const logo = data.logo
      ? imagePath(data.logo)
      : "";

    // Redes sociales.
    const socials = (data.redes || [])
      .filter(item => item && safe(item.url))
      .map(item => `
        <a
          class="social-link"
          href="${esc(safe(item.url))}"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span class="social-icon">
            ${esc(item.icono || item.nombre)}
          </span>
          ${esc(item.nombre)}
        </a>
      `)
      .join("");

    // Servicios.
    const services = (data.servicios || [])
      .filter(item => item && item.nombre)
      .map(item => `
        <div class="item">
          <strong>${esc(item.nombre)}</strong>
          <p>${esc(item.descripcion || "")}</p>
        </div>
      `)
      .join("");

    // Datos de contacto.
    const contact = data.contacto || {};

    const whatsappNumber = String(contact.whatsapp || "")
      .replace(/\D/g, "");

    const whatsapp = whatsappNumber
      ? safe(`https://wa.me/${whatsappNumber}`)
      : "";

    const email = contact.correo
      ? safe(`mailto:${contact.correo}`)
      : "";

    const phone = contact.telefono
      ? safe(`tel:${contact.telefono}`)
      : "";

    // Botones de contacto.
    const buttons = [
      whatsapp
        ? `<a class="action-button primary" href="${esc(whatsapp)}" target="_blank" rel="noopener">WhatsApp</a>`
        : "",

      phone
        ? `<a class="action-button" href="${esc(phone)}">Llamar</a>`
        : "",

      email
        ? `<a class="action-button" href="${esc(email)}">Correo</a>`
        : "",

      `<a class="action-button" href="contacto.vcf" download>Guardar contacto</a>`
    ].filter(Boolean).join("");

    // Construir la tarjeta.
    root.innerHTML = `
      <main class="card-shell">

        ${logo ? `
          <img
            class="brand-logo"
            src="${esc(logo)}"
            alt="Logotipo de ${esc(data.marca || "la organización")}"
          >
        ` : ""}

        <img
          class="profile-photo"
          src="${esc(photo)}"
          alt="Fotografía de ${esc(data.nombre || "perfil")}"
          loading="eager"
          onerror="this.onerror=null;this.src='foto.svg';"
        >

        <h1 class="profile-name">
          ${esc(data.nombre || "Nombre de demostración")}
        </h1>

        ${data.cargo ? `
          <p class="profile-role">
            ${esc(data.cargo)}
          </p>
        ` : ""}

        ${data.descripcion ? `
          <p class="profile-description">
            ${esc(data.descripcion)}
          </p>
        ` : ""}

        ${data.ubicacion ? `
          <p class="profile-location">
            ${esc(data.ubicacion)}
          </p>
        ` : ""}

        <div class="accent-line"></div>

        ${socials ? `
          <h2 class="section-title">Conecta conmigo</h2>
          <nav class="social-grid">
            ${socials}
          </nav>
        ` : ""}

        ${buttons ? `
          <h2 class="section-title">Contacto</h2>
          <div class="action-list">
            ${buttons}
          </div>
        ` : ""}

        ${services ? `
          <h2 class="section-title">Servicios</h2>
          <div class="item-list">
            ${services}
          </div>
        ` : ""}

        <footer class="card-footer">
          <strong>${esc(data.nombre || "")}</strong>
          <p>${esc(data.lema || "Identidad · Conexión · Confianza")}</p>
          <small>
            © ${new Date().getFullYear()}
            · ${esc(data.marca || "IdentikitDigital")}
          </small>
        </footer>

      </main>
    `;

  } catch (error) {
    console.error("Error al cargar la tarjeta:", error);

    root.innerHTML = `
      <main class="card-shell">
        <h2>No se pudo cargar la tarjeta</h2>
        <p>Verifica que datos.json esté disponible.</p>
      </main>
    `;
  }
})();
