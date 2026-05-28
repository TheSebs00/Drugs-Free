// ======================================
// ESPERAR A QUE CARGUE LA PAGINA
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // SECCION MENSAJES MOTIVACIONALES
    // ======================================

    const botonFrase = document.getElementById("boton-frase");
    const frase = document.getElementById("frase-cargando");

    // FUNCION PARA OBTENER CONSEJOS
    async function obtenerConsejo() {

        // Verificar si los elementos existen
        if (!botonFrase || !frase) {
            return;
        }

        frase.textContent = "Buscando consejo...";

        try {

            // ======================================
            // API 1 -> CONSEJO EN INGLES
            // ======================================

            const respuestaAdvice = await fetch("https://api.adviceslip.com/advice");

            const datosAdvice = await respuestaAdvice.json();

            const consejoIngles = datosAdvice.slip.advice;

            // ======================================
            // API 2 -> TRADUCCION A ESPAÑOL
            // ======================================

            const respuestaTraduccion = await fetch(
                `https://api.mymemory.translated.net/get?q=${encodeURIComponent(consejoIngles)}&langpair=en|es`
            );

            const datosTraduccion = await respuestaTraduccion.json();

            const consejoEspanol = datosTraduccion.responseData.translatedText;

            // Mostrar mensaje traducido
            frase.textContent = consejoEspanol;

        } catch (error) {

            frase.textContent = "No se pudo cargar el consejo.";

            console.error("Error:", error);
        }
    }

    // ======================================
    // EVENTO CLICK
    // ======================================

    if (botonFrase) {

        botonFrase.addEventListener("click", obtenerConsejo);

        // EVENTO MOUSEOVER
        botonFrase.addEventListener("mouseover", () => {
            botonFrase.textContent = "Haz clic para inspirarte";
        });

        // EVENTO MOUSEOUT
        botonFrase.addEventListener("mouseout", () => {
            botonFrase.textContent = "Obtener nuevo consejo";
        });

        // CARGAR CONSEJO AUTOMATICAMENTE
        obtenerConsejo();
    }

    // ======================================
    // VALIDACION DE INICIO DE SESION
    // ======================================

    const botonLogin = document.getElementById("boton-login");

    if (botonLogin) {

        botonLogin.addEventListener("click", (event) => {

            // Evitar recargar la pagina
            event.preventDefault();

            const correo = document.getElementById("correo").value.trim();
            const contrasena = document.getElementById("contrasena").value.trim();

            // Expresion regular para validar correo
            const expresionCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            // VALIDAR CORREO
            if (!expresionCorreo.test(correo)) {

                alert("Ingresa un correo electrónico válido.");

                return;
            }

            // VALIDAR CONTRASEÑA
            if (contrasena.length < 6) {

                alert("La contraseña debe tener mínimo 6 caracteres.");

                return;
            }

            // SI TODO SALE BIEN
            alert("Inicio de sesión exitoso.");

        });

    }

});
