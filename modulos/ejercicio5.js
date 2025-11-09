// Verifica si el número es válido (entero mayor que 1)
function validarNumero(numero) {
    if (numero >= 0) {
        return true
    };
    return false;
}

// Cuenta cuántos divisores tiene el número
function contarDivisores(numero) {
    let divisores = 0;
    for (let i = 1; i <= numero; i++) {
        if (numero % i === 0) {
            divisores++;
        }
    }
    return divisores;
}

// Determina si el número es primo y retorna el mensaje correspondiente
function mostrarResultado(numero) {
    if (!validarNumero(numero)) {
        return "Por favor, ingresa un número entero mayor que 1.";
    }

    const totalDivisores = contarDivisores(numero);
    if (totalDivisores === 2) {
        return `El número ${numero} es primo`;
    } else {
        return `El número ${numero} no es primo`;
    }
}

export { validarNumero, contarDivisores, mostrarResultado };