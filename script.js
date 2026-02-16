// IP fija cuando la Pico W funciona como Punto de Acceso (Access Point)
const IP_PICO = "http://192.168.4.1"; 

function enviarDato(opcion) {
    const statusDiv = document.getElementById("status");
    
    // Feedback visual inmediato para saber que presionaste el botón
    statusDiv.innerText = "Enviando secuencia " + opcion + "...";
    statusDiv.style.color = "#0d6efd"; 

    // Uso de Fetch API (Requisito de la práctica)
    fetch(`${IP_PICO}/?opt=${opcion}`, {
        mode: 'no-cors', // Evita bloqueos de seguridad del navegador
        method: 'GET'
    })
    .then(() => {
        // Mensaje de éxito si la señal salió del celular
        statusDiv.innerText = "Secuencia " + opcion + " enviada";
        statusDiv.style.color = "#198754"; 
    })
    .catch(error => {
        // Mensaje de error si no estás conectado al Wi-Fi de la Pico
        statusDiv.innerText = "Error: Conéctate al Wi-Fi 'PICO_CONTROL_LED'";
        statusDiv.style.color = "#dc3545"; 
    });
}