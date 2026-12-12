
function getBiblioteca() {
  return new Promise((resolve, reject) => {

    if (!CONFIG.API_URL) {
      reject(new Error("No se ha configurado la URL de la API."));
      return;
    }

    const callbackName =
      "bibliotecaCallback_" + Date.now();

    const script = document.createElement("script");

    const timeout = setTimeout(() => {
      limpiar();
      reject(new Error("La API tardó demasiado en responder."));
    }, 20000);

    function limpiar() {
      clearTimeout(timeout);
      delete window[callbackName];

      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    }

    window[callbackName] = function(resultado) {
      limpiar();

      if (!resultado || resultado.success !== true) {
        reject(new Error(
          resultado?.message || "No se pudo obtener la biblioteca."
        ));
        return;
      }

      resolve(resultado);
    };

    script.onerror = function() {
      limpiar();
      reject(new Error("No se pudo conectar con Google Apps Script."));
    };

    script.src =
      CONFIG.API_URL +
      "?callback=" +
      encodeURIComponent(callbackName);

    document.body.appendChild(script);
  });
}

  