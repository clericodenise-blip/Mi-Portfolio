const botonMenu = document.getElementById("boton-menu");
const menuPrincipal = document.getElementById("menu-principal");
const botonTema = document.getElementById("boton-tema");

if (botonMenu && menuPrincipal) {
    botonMenu.addEventListener("click", () => {
        const menuAbierto = menuPrincipal.classList.toggle("menu-abierto");
        botonMenu.setAttribute("aria-expanded", String(menuAbierto));
        botonMenu.setAttribute("aria-label", menuAbierto ? "Cerrar menú" : "Abrir menú");
        botonMenu.innerHTML = menuAbierto
            ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
            : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
    });

    menuPrincipal.querySelectorAll("a").forEach((enlace) => {
        enlace.addEventListener("click", () => {
            menuPrincipal.classList.remove("menu-abierto");
            botonMenu.setAttribute("aria-expanded", "false");
            botonMenu.setAttribute("aria-label", "Abrir menú");
            botonMenu.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
        });
    });
}

function aplicarTema(tema) {
    document.body.dataset.theme = tema;

    if (botonTema) {
        const modoOscuro = tema === "dark";
        botonTema.setAttribute("aria-pressed", String(modoOscuro));
        botonTema.setAttribute(
            "aria-label",
            modoOscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
        );
        botonTema.innerHTML = modoOscuro
            ? '<i class="fa-solid fa-sun" aria-hidden="true"></i><span class="tema-texto">Modo claro</span>'
            : '<i class="fa-solid fa-moon" aria-hidden="true"></i><span class="tema-texto">Modo oscuro</span>';
    }
}

let temaGuardado = "dark";
try {
    temaGuardado = localStorage.getItem("tema-portfolio") || "dark";
} catch (error) {
    // Si el navegador bloquea el almacenamiento, se usa el tema oscuro por defecto.
}
if (temaGuardado !== "dark" && temaGuardado !== "light") temaGuardado = "dark";
aplicarTema(temaGuardado);

if (botonTema) {
    botonTema.addEventListener("click", () => {
        const nuevoTema = document.body.dataset.theme === "dark" ? "light" : "dark";
        try {
            localStorage.setItem("tema-portfolio", nuevoTema);
        } catch (error) {
            // El cambio visual funciona aunque el navegador no permita guardar la preferencia.
        }
        aplicarTema(nuevoTema);
    });
}

const anio = document.getElementById("anio");
if (anio) anio.textContent = new Date().getFullYear();
if ("serviceWorker" in navigator){
    //esperamos a que la pagina termine de cargar
    window.addEventListener("load", () =>{
        //registramos el service worker
        navigator.serviceWorker.register("./sw.js")
        //si se registra correctamente
        .then((registro)=> {
            console.log("service worker registrado correctamente");
            console.log(registro);
        })
        //si ocurre algun error
        .catch((error)=> {
            console.error("error al registrar el service worker: ", error);
        });

    });
    
}
