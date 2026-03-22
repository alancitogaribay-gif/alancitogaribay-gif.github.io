// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Roba mi corazon y sujeta mi lengua", time: 8 },
  { text: "Siento mi tiempo y mi tiempo ha llegado", time: 16 },
  { text: "Dejame entrar, no asegures la puerta", time: 24 },
  { text: "Nunca me he sentido de esta forma antes", time: 34 },
  { text: "Y las ruedas siguen girando", time: 41 },
  { text: "El baterista empieza a tocar", time: 45 },
  { text: "No se en que camino voy", time: 49 },
  { text: "No se de que lado he venido", time: 54 },
  { text: "Manten mi cabeza en tus manos", time: 68 },
  { text: "Necesito a alguien que entienda", time: 76 },
  { text: "Necesito a alguien que escuche", time: 84 },
  { text: "Por ti he esperado todos estos años", time: 91 },
  { text: "Por ti esperaria hasta que llegue el reino", time: 98 },
  { text: "Hasta que mi dia, mi dia se acabe", time: 109 },
  { text: "Y di que vendras y me liberaras", time: 115 },
  { text: "Solo di que esperaras, esperaras por mi", time: 123 },
  { text: "En tus lagrimas y en tu sangre", time: 140 },
  { text: "En tu fuego e inundacion", time: 148  },
  { text: "Te escucho reir, te escucho cantar", time: 156 },
  { text: "No podria cambiar nada", time: 164 },
  { text: "Y las ruedas siguen girando", time: 169 },
  { text: "Los bateristas empiezan a tocar", time: 173 },
  { text: "No se en que camino voy", time: 177 },
  { text: "No se en que me he convertido", time: 181 },
  { text: "Por ti esperaria hasta que llegue el reino", time: 186 },
  { text: "Hasta que mis dias, mis dias terminen", time: 195 },
  { text: "Y di que vendras y me liberaras", time: 203 },
  { text: "Solo di que esperaras, esperaras por mi", time: 211 },
  { text: "Solo di que esperaras, esperaras por mi", time: 120 },
  { text: "Solo di que esperaras, esperaras por mi", time: 128 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);