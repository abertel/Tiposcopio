async function inicializarTiposcopio() {
    const video = document.getElementById('video');
    const errorDiv = document.getElementById('error-msg');

    // Configuración para pedir la cámara trasera y buena resolución
    const opciones = {
        video: {
            facingMode: 'environment', // Fuerza cámara trasera
            width: { ideal: 1280 },
            height: { ideal: 720 }
        },
        audio: false // No necesitamos micrófono
    };

    try {
        // Solicita acceso a la cámara
        const stream = await navigator.mediaDevices.getUserMedia(opciones);
        video.srcObject = stream;
        
        // Ejecuta el video una vez que los metadatos estén listos
        video.onloadedmetadata = () => {
            video.play().catch(e => console.error("Error al iniciar play:", e));
        };
    } catch (error) {
        console.error("Error detallado de la cámara:", error);
        // Muestra el cartel de error en pantalla si falla
        errorDiv.style.display = 'block';
    }
}

// Arranca la lógica cuando la página terminó de cargar por completo
document.addEventListener('DOMContentLoaded', inicializarTiposcopio);
