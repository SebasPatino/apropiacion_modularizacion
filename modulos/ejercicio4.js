// Función para calcular el subtotal: cantidad × precio unitario
function calcularSubtotal(cantidad, precioUnitario) {
    return cantidad * precioUnitario;
}

// Función para calcular el IVA (19% del subtotal)
function calcularIVA(subtotal) {
    return subtotal * 0.19;
}

// Función para calcular el total a pagar: subtotal + IVA
function calcularTotal(subtotal, iva) {
    return subtotal + iva;
}

// Exportamos las funciones
export { calcularSubtotal, calcularIVA, calcularTotal };