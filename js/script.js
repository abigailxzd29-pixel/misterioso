function checkPassword() {
  const input = document.getElementById("password").value;
  const login = document.getElementById("login");
  const letter = document.getElementById("letter");
  const error = document.getElementById("error");

  const videoInicio = document.getElementById("videoInicio");
  const videoCarta = document.getElementById("videoCarta");
  const musicaCarta = document.getElementById("musicaCarta");

  if (input === "QUIN") {
    // Ocultar error y login
    error.style.display = "none";
    login.style.display = "none";

    // Cambiar video
    videoInicio.style.display = "none";
    videoCarta.classList.remove("hidden");

    // Mostrar carta
    letter.classList.remove("hidden");

    // Reproducir música
    musicaCarta.volume = 0.6;
    musicaCarta.play().catch(() => {
      console.log("El navegador bloqueó el autoplay");
    });

  } else {
    error.style.display = "block";
  }
}
