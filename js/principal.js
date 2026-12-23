/* Contacto: rellena los botones con los datos de config.js */
const pendiente = (dato) => !dato || dato.startsWith("[");

const direcciones = {
  whatsapp: () =>
    `https://wa.me/${CONTACTO.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(CONTACTO.mensaje)}`,
  correo: () =>
    `mailto:${CONTACTO.correo}?subject=${encodeURIComponent(CONTACTO.asunto)}&body=${encodeURIComponent(CONTACTO.mensaje)}`,
};

for (const via of Object.keys(direcciones)) {
  const dato = CONTACTO[via];
  const enlace = document.querySelector(`[data-via="${via}"]`);
  document.querySelector(`[data-dato="${via}"]`).textContent = dato;

  if (pendiente(dato)) {
    enlace.hidden = true;
    console.warn(`Nácar: falta poner el dato de ${via} en js/config.js`);
  } else {
    enlace.href = direcciones[via]();
    if (via === "whatsapp") {
      enlace.target = "_blank";
      enlace.rel = "noopener";
    }
  }
}

/* Año del pie */
document.querySelector("[data-anio]").textContent = new Date().getFullYear();

/* Menú en móvil */
const boton = document.querySelector(".menu-boton");
const menu = document.querySelector(".menu");

function abrirMenu(abierto) {
  boton.setAttribute("aria-expanded", abierto);
  boton.textContent = abierto ? "Cerrar" : "Menú";
  menu.classList.toggle("menu--abierto", abierto);
}

boton.addEventListener("click", () => abrirMenu(boton.getAttribute("aria-expanded") !== "true"));
menu.addEventListener("click", (e) => e.target.closest("a") && abrirMenu(false));
document.addEventListener("click", (e) => !e.target.closest(".cabecera") && abrirMenu(false));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && boton.getAttribute("aria-expanded") === "true") {
    abrirMenu(false);
    boton.focus();
  }
});
