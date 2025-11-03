document.addEventListener("DOMContentLoaded", () => {
  // Referencias a los elementos
  const copyBtn = document.getElementById("copyBtn");
  const emailInput = document.getElementById("emailInput");

  // Configuración inicial del botón
  copyBtn.innerHTML = "<span>Copiar correo</span>";

  // Evento principal: clic en el botón
  copyBtn.addEventListener("click", async () => {
    try {
      // Copiar texto al portapapeles
      await navigator.clipboard.writeText(emailInput.value);

      // --- Etapa 1: Inicia animación de carga ---
      copyBtn.classList.add("loading");

      // Después de 1s, mostrar éxito con tick
      setTimeout(() => {
        copyBtn.classList.remove("loading");
        copyBtn.classList.add("success");
        copyBtn.innerHTML = "<span>✅ Copiado!</span>";
      }, 1000);

      // --- Etapa 2: Regresar al estado original ---
      setTimeout(() => {
        copyBtn.classList.remove("success");
        copyBtn.innerHTML = "<span>Copiar correo</span>";
      }, 2500);

    } catch (error) {
      // En caso de fallo, mostrar aviso
      alert("No se pudo copiar. Seleccione y copie manualmente.");
    }
  });
});
