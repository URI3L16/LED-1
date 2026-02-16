// IP fija de la Pico W en modo Punto de Acceso
const IP_PICO = "http://192.168.4.1"; 

function enviarDato(opcion) {
    console.log("Intentando enviar opción: " + opcion);
    
    // Fetch API configurada para redes locales sin internet
    fetch(`${IP_PICO}/?opt=${opcion}`, {
        mode: 'no-cors', // Evita bloqueos de seguridad del navegador
        method: 'GET',
        cache: 'no-store' // Obliga al celular a enviar una señal nueva siempre
    })
    .then(() => {
        console.log("Señal enviada a la Pico W");
        // Opcional: podrías cambiar el color de un texto aquí para saber que funcionó
    })
    .catch(error => {
        console.error("Error de conexión:", error);
        alert("¡Error! Revisa que estés conectado al Wi-Fi de la Pico y tengas los datos móviles APAGADOS.");
    });
}
