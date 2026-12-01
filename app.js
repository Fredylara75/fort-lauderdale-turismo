app.js
js/app.js
document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // 1. MENÚ DESPLEGABLE (mouseover y mouseout)
    // ==========================================
    const menuExperiencias = document.getElementById("menu-experiencias");
    const submenuLista = document.getElementById("submenu-lista");

    // Cuando el ratón pasa por encima, agregamos la clase 'mostrar'
    menuExperiencias.addEventListener("mouseover", () => {
        submenuLista.classList.add("mostrar");
    });

    // Cuando el ratón sale del área, quitamos la clase 'mostrar'
    menuExperiencias.addEventListener("mouseout", () => {
        submenuLista.classList.remove("mostrar");
    });


    // ==========================================
    // 2. SLIDER DE IMÁGENES (setInterval y manual)
    // ==========================================
    const slides = document.querySelectorAll(".slide");
    const btnAnterior = document.getElementById("btn-anterior");
    const btnSiguiente = document.getElementById("btn-siguiente");
    let indiceActual = 0;

    // Función para mostrar una imagen específica según su índice
    function mostrarSlide(indice) {
        // Ocultamos todas las imágenes
        slides.forEach(slide => slide.classList.remove("activo"));
        
        // Controlamos los límites para que sea un ciclo infinito
        if (indice >= slides.length) {
            indiceActual = 0;
        } else if (indice < 0) {
            indiceActual = slides.length - 1;
        } else {
            indiceActual = indice;
        }

        // Mostramos únicamente la imagen actual
        slides[indiceActual].classList.add("activo");
    }

    // Navegación manual con clics
    btnSiguiente.addEventListener("click", () => {
        mostrarSlide(indiceActual + 1);
        reiniciarIntervalo();
    });

    btnAnterior.addEventListener("click", () => {
        mostrarSlide(indiceActual - 1);
        reiniciarIntervalo();
    });

    // Intervalo automático: cambia la imagen cada 4000 milisegundos (4 segundos)
    let intervaloSlider = setInterval(() => {
        mostrarSlide(indiceActual + 1);
    }, 4000);

    // Función para evitar que el slider salte justo después de hacer clic manual
    function reiniciarIntervalo() {
        clearInterval(intervaloSlider);
        intervaloSlider = setInterval(() => {
            mostrarSlide(indiceActual + 1);
        }, 4000);
    }


    // ==========================================
    // 3. MANIPULACIÓN DEL DOM: SALUDO E IDIOMA
    // ==========================================
    const selectorIdioma = document.getElementById("idioma");
    const mensajeBienvenida = document.getElementById("mensaje-bienvenida");

    // Diccionario de contenidos culturales (Español e Inglés)
    const textos = {
        es: {
            manana: "¡Buenos días! El cielo de Fort Lauderdale está despejado para saltar.",
            tarde: "¡Buenas tardes! Hora perfecta para disfrutar la playa y la caída libre.",
            noche: "¡Buenas noches! Planea tu próxima aventura en Fort Lauderdale.",
            tituloPrincipal: "Vive la Adrenalina en Fort Lauderdale",
            navInicio: "Inicio",
            navExperiencias: "Experiencias ▾",
            subParacaidismo: "Paracaidismo Caída Libre",
            subPlayas: "Playas y Canales",
            subHoteles: "Hoteles y Resorts",
            subGastronomia: "Gastronomía Local",
            navContacto: "Reservar Salto",
            tituloSlide: "Salta al vacío desde 14,000 pies de altura",
            descSlide: "La mejor vista del océano Atlántico en caída libre.",
            tituloSeccion: "Turismo de Aventura y Cultura",
            textoSeccion: "Descubre la Venecia de América combinando la emoción extrema del paracaidismo con la relajación de nuestras playas, cultura vibrante y gastronomía internacional."
        },
        en: {
            manana: "Good morning! Fort Lauderdale skies are clear for skydiving.",
            tarde: "Good afternoon! Perfect time to enjoy the beach and freefall.",
            noche: "Good evening! Plan your next adventure in Fort Lauderdale.",
            tituloPrincipal: "Feel the Adrenaline in Fort Lauderdale",
            navInicio: "Home",
            navExperiencias: "Experiences ▾",
            subParacaidismo: "Freefall Skydiving",
            subPlayas: "Beaches & Canals",
            subHoteles: "Hotels & Resorts",
            subGastronomia: "Local Gastronomy",
            navContacto: "Book a Jump",
            tituloSlide: "Jump from 14,000 feet above the coast",
            descSlide: "The ultimate Atlantic Ocean view in pure freefall.",
            tituloSeccion: "Adventure Tourism & Culture",
            textoSeccion: "Discover the Venice of America combining extreme skydiving thrills with relaxing beaches, vibrant culture, and world-class dining."
        }
    };

    // Función que calcula la hora del sistema y actualiza todo el DOM
    function actualizarInterfazCultural() {
        const idiomaSeleccionado = selectorIdioma.value;
        const horaActual = new Date().getHours();
        const diccionario = textos[idiomaSeleccionado];

        // 1. Determinar saludo según la hora del día
        let saludoHora = "";
        if (horaActual >= 6 && horaActual < 12) {
            saludoHora = diccionario.manana;
        } else if (horaActual >= 12 && horaActual < 19) {
            saludoHora = diccionario.tarde;
        } else {
            saludoHora = diccionario.noche;
        }

        // 2. Inyectar textos en el HTML manipulando el DOM
        mensajeBienvenida.textContent = saludoHora;
        document.getElementById("titulo-principal").textContent = diccionario.tituloPrincipal;
        document.getElementById("nav-inicio").textContent = diccionario.navInicio;
        document.getElementById("nav-experiencias").textContent = diccionario.navExperiencias;
        document.getElementById("sub-paracaidismo").textContent = diccionario.subParacaidismo;
        document.getElementById("sub-playas").textContent = diccionario.subPlayas;
        document.getElementById("sub-hoteles").textContent = diccionario.subHoteles;
        document.getElementById("sub-gastronomia").textContent = diccionario.subGastronomia;
        document.getElementById("nav-contacto").textContent = diccionario.navContacto;
        document.getElementById("titulo-slide").textContent = diccionario.tituloSlide;
        document.getElementById("desc-slide").textContent = diccionario.descSlide;
        document.getElementById("titulo-seccion").textContent = diccionario.tituloSeccion;
        document.getElementById("texto-seccion").textContent = diccionario.textoSeccion;
    }

    // Ejecutar al cargar la página y cada vez que el usuario cambie el idioma
    actualizarInterfazCultural();
    selectorIdioma.addEventListener("change", actualizarInterfazCultural);
});

