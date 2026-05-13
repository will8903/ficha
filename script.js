// Variable global para el QR
let qr;

window.onload = function() {
    const audio = document.getElementById('audioAniversario');
    
    // Función mejorada para forzar la reproducción
    const iniciarAudio = () => {
        if (audio) {
            audio.muted = false;
            audio.play()
                .then(() => {
                    console.log("Audio iniciado correctamente.");
                    // Limpiamos los eventos para que no se repitan
                    document.removeEventListener('click', iniciarAudio);
                    document.removeEventListener('touchstart', iniciarAudio);
                })
                .catch(err => console.log("Error de reproducción:", err));
        }
    };

    // Intentar reproducción silenciosa inicial
    if (audio) {
        audio.play().catch(() => {
            console.log("Interacción requerida para el audio.");
            // Escuchamos clic o toque en pantalla para activar el sonido
            document.addEventListener('click', iniciarAudio);
            document.addEventListener('touchstart', iniciarAudio);
        });
    }

    // --- Lógica del QR ---
    const nombreEquipoElement = document.getElementById('nombreEquipo');
    const textoQR = nombreEquipoElement ? nombreEquipoElement.innerText : "La Bombonera";

    qr = new QRCode(document.getElementById("qrcode"), {
        text: textoQR,
        width: 65,
        height: 65,
        colorDark : "#003566",
        colorLight : "#ffffff",
        correctLevel : QRCode.CorrectLevel.H
    });
};

// Función para el botón de generar carnet
function generarCarnet() {
    const equipo = document.getElementById('nombreEquipo').innerText;
    const boton = document.querySelector('button');
    
    boton.innerText = "PROCESANDO...";
    boton.style.opacity = "0.7";

    setTimeout(() => {
        alert(`¡Registro Exitoso!\n\nBienvenidos al 4° Aniversario de La Bombonera de Río Seco.`);
        boton.innerText = "GENERAR FICHA DIGITAL";
        boton.style.opacity = "1";
    }, 1200);
}