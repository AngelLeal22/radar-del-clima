function updateBackground(temp) {
    const body = document.body;
    if (temp < 15) {
        body.className = 'cold'; // Aplica el azul claro
    } else if (temp > 25) {
        body.className = ''; // Vuelve al color original (cálido)
    } else {
        body.className = 'night'; // Opcional para otros estados
    }
}