/* ==========================================================
   CuervoLingüe - lógica de la aplicación
   Flujo: el usuario escribe una palabra, elige idiomas, y al
   presionar el botón se traduce, se muestra su dibujo y se lee
   en voz alta en el idioma destino.
   Requiere que data/vocabulario.js se cargue ANTES que este archivo.
   ========================================================== */

// ---------- 1. ELEMENTOS DE LA PÁGINA ----------
// Se guardan en "cajas con nombre" para usarlos sin buscarlos cada vez.
// Cada id coincide con el id escrito en index.html.
const textoEntrada = document.getElementById("texto-entrada");
const idiomaOrigen = document.getElementById("idioma-origen");
const idiomaDestino = document.getElementById("idioma-destino");
const selectorVoz = document.getElementById("voz");
const controlVelocidad = document.getElementById("velocidad");
const valorVelocidad = document.getElementById("valor-velocidad");
const botonTraducir = document.getElementById("boton-traducir");
const botonEscuchar = document.getElementById("boton-escuchar");
const resultado = document.getElementById("resultado");
const visual = document.getElementById("visual");

// ---------- 2. CONFIGURACIÓN ----------
// Convierte el código corto del idioma al código que necesita la voz
// (incluye la región: es-MX = español de México, en-US = inglés de EE. UU.).
const codigosDeVoz = {
  es: "es-MX",
  en: "en-US",
  fr: "fr-FR",
};

// ---------- 3. MEMORIA DE LA ÚLTIMA TRADUCCIÓN ----------
// Se guardan para que "Escuchar de nuevo" pueda repetirla sin traducir otra vez.
let ultimaTraduccion = "";
let ultimoIdioma = "";

// ---------- 4. VOCABULARIO Y DIBUJOS ----------

// Deja el texto "limpio" para compararlo: sin espacios de más,
// en minúsculas y sin acentos. Así "Árbol", "arbol" y " ÁRBOL " son iguales.
function normalizar(texto) {
  return texto
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

// Busca la palabra en la lista "vocabulario" (data/vocabulario.js),
// usando el idioma en que el usuario escribió. Devuelve la ficha o nada.
function buscarEnVocabulario(texto, idioma) {
  const buscado = normalizar(texto);

  return vocabulario.find(function (palabra) {
    return normalizar(palabra[idioma]) === buscado;
  });
}

// Muestra el emoji de la palabra dentro de la caja "visual".
function mostrarEmoji(palabra) {
  const emoji = document.createElement("span");
  emoji.className = "visual-emoji";
  emoji.textContent = palabra.emoji;
  emoji.setAttribute("aria-label", palabra.es); // descripción para lectores de pantalla
  visual.appendChild(emoji);
}

// Muestra la foto de la palabra si tiene una; si no, muestra el emoji.
function mostrarVisual(palabra) {
  visual.innerHTML = ""; // limpia lo anterior

  if (!palabra) {
    return; // si la palabra no está en el vocabulario, no se muestra nada
  }

  if (palabra.imagen) {
    const foto = document.createElement("img");
    foto.src = palabra.imagen;
    foto.alt = palabra.es;
    foto.className = "visual-imagen";
    // Si la foto no carga, se cambia por el emoji para no mostrar una imagen rota
    foto.onerror = function () {
      foto.remove();
      mostrarEmoji(palabra);
    };
    visual.appendChild(foto);
  } else {
    mostrarEmoji(palabra);
  }
}

// ---------- 5. VOZ ----------

// Llena la lista de voces con las que tu dispositivo tiene para el idioma destino.
function cargarVoces() {
  const todasLasVoces = window.speechSynthesis.getVoices();
  const idioma = idiomaDestino.value;

  // Se queda solo con las voces del idioma elegido (por ejemplo, las que empiezan con "en")
  const vocesDelIdioma = todasLasVoces.filter(function (voz) {
    return voz.lang.toLowerCase().startsWith(idioma);
  });

  selectorVoz.innerHTML = "";

  // La opción "Automática" deja que el navegador elija la voz
  const opcionAutomatica = document.createElement("option");
  opcionAutomatica.value = "";
  opcionAutomatica.textContent = "Automática";
  selectorVoz.appendChild(opcionAutomatica);

  vocesDelIdioma.forEach(function (voz) {
    const opcion = document.createElement("option");
    opcion.value = voz.name;
    opcion.textContent = `${voz.name} (${voz.lang})`;
    selectorVoz.appendChild(opcion);
  });
}

// Lee un texto en voz alta usando la voz del navegador (Web Speech API).
function hablar(texto, codigoIdioma) {
  // Avisa si el navegador no sabe hablar
  if (!("speechSynthesis" in window)) {
    alert("Tu navegador no soporta síntesis de voz.");
    return;
  }

  // Corta cualquier audio anterior para que no se encimen las voces
  window.speechSynthesis.cancel();

  // "locucion" es el pedido de voz: qué decir, en qué idioma y a qué velocidad
  const locucion = new SpeechSynthesisUtterance(texto);
  locucion.lang = codigosDeVoz[codigoIdioma];
  locucion.rate = Number(controlVelocidad.value); // 1 = normal, 0.8 = más lenta

  // Si el usuario eligió una voz concreta, se usa (solo si es del idioma correcto)
  const nombreVoz = selectorVoz.value;
  if (nombreVoz !== "") {
    const vozElegida = window.speechSynthesis.getVoices().find(function (voz) {
      return voz.name === nombreVoz && voz.lang.toLowerCase().startsWith(codigoIdioma);
    });

    if (vozElegida) {
      locucion.voice = vozElegida;
      locucion.lang = vozElegida.lang;
    }
  }

  window.speechSynthesis.speak(locucion);
}

// ---------- 6. TRADUCCIÓN CON API ----------

// Pide la traducción al servicio MyMemory (gratuito).
// "async/await": espera a que internet responda antes de seguir.
// Límites del servicio: unos 500 caracteres por petición y una cuota diaria.
async function traducir(texto, idiomaDe, idiomaA) {
  const direccion = "https://api.mymemory.translated.net/get";
  // encodeURIComponent adapta el texto para viajar de forma segura dentro de la dirección web
  const url = `${direccion}?q=${encodeURIComponent(texto)}&langpair=${idiomaDe}|${idiomaA}`;

  const respuesta = await fetch(url);
  const datos = await respuesta.json();

  // Si el servicio avisa de un error (por ejemplo, cuota agotada), se detiene
  // en lugar de mostrar ese aviso como si fuera una traducción
  if (Number(datos.responseStatus) !== 200) {
    throw new Error("El servicio de traducción no respondió bien.");
  }

  return datos.responseData.translatedText;
}

// ---------- 7. EVENTOS (lo que pasa cuando el usuario hace algo) ----------

// Botón "Traducir y escuchar"
botonTraducir.addEventListener("click", async function () {
  const texto = textoEntrada.value.trim();

  visual.innerHTML = ""; // limpia el dibujo anterior

  // Validaciones: texto vacío o idiomas iguales
  if (texto === "") {
    resultado.textContent = "Escribe algo para traducir.";
    return;
  }

  if (idiomaOrigen.value === idiomaDestino.value) {
    resultado.textContent = "Elige dos idiomas distintos.";
    return;
  }

  // Primero se busca en el vocabulario propio, que es más confiable
  // que la traducción automática y no gasta la cuota diaria de la API
  const palabraConocida = buscarEnVocabulario(texto, idiomaOrigen.value);

  try {
    if (palabraConocida) {
      // Está en la lista: se usa su traducción y su dibujo
      ultimaTraduccion = palabraConocida[idiomaDestino.value];
      resultado.textContent = ultimaTraduccion;
      mostrarVisual(palabraConocida);
    } else {
      // No está en la lista: se consulta la API (puede tener errores)
      resultado.textContent = "Traduciendo...";
      ultimaTraduccion = await traducir(texto, idiomaOrigen.value, idiomaDestino.value);
      resultado.textContent = ultimaTraduccion;
    }

    ultimoIdioma = idiomaDestino.value;
    hablar(ultimaTraduccion, ultimoIdioma);
  } catch (error) {
    // Si algo falla (sin internet, cuota agotada), se avisa sin romper la página
    resultado.textContent = "No se pudo traducir. Intenta de nuevo.";
    console.error(error); // el detalle técnico queda en la consola
  }
});

// Botón "Escuchar de nuevo": repite la última traducción
botonEscuchar.addEventListener("click", function () {
  if (ultimaTraduccion === "") {
    resultado.textContent = "Primero traduce algo.";
    return;
  }
  hablar(ultimaTraduccion, ultimoIdioma);
});

// Muestra el número de velocidad mientras se mueve la barra
controlVelocidad.addEventListener("input", function () {
  valorVelocidad.textContent = controlVelocidad.value;
});

// ---------- 8. INICIO ----------
// La lista de voces cambia al elegir otro idioma destino
idiomaDestino.addEventListener("change", cargarVoces);
// Algunos navegadores cargan las voces con retraso; este evento avisa cuando ya están
window.speechSynthesis.addEventListener("voiceschanged", cargarVoces);
cargarVoces();

console.log("¡script.js está conectado!");