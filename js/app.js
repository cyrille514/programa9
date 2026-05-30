
//  SELECTORES DEL DOM (Captura de elementos de la interfaz)

const btnGenerar = document.querySelector('#btnGenerar');
const inputResultado = document.querySelector('#inputResultado');


//  FUNCIÓN FLECHA PURA (Lógica matemática del rango 501 - 600)

const obtenerNumeroAleatorio = () => {
    const min = 501;
    const max = 600;
    
    // Genera un número entero matemático exacto dentro del rango establecido
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

// CONTROLADOR DE EVENTO (Handler)
const mostrarResultadoEnPantalla = () => {

    const numeroFinal = obtenerNumeroAleatorio();
    
    // Inserta el número dentro del formulario de salida
    inputResultado.value = numeroFinal;
};

//  ESCUCHADORES DE EVENTOS (Listeners independientes)

btnGenerar.addEventListener('click', mostrarResultadoEnPantalla);

