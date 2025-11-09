// Importamos la función saludoPersonalizado desde el archivo ubicado en "./modulos/index.js"
import { 
    saludoPersonalizado,
    calcularPromedio,
    contarHasta,
    calcularSubtotal,
    calcularIVA,
    calcularTotal,
    mostrarResultado
} from "./modulos/index.js";

// Ejercicio1-------------------------------------------------------------------------------------------------

// Mostramos un cuadro de diálogo para que el usuario ingrese su nombre
let nombreUsuario = prompt("Por favor, ingresa tu nombre:");
// Mostramos el mismo saludo en la consola del navegador y en el alert (ventana emergente)
alert(saludoPersonalizado(nombreUsuario));
console.log(saludoPersonalizado(nombreUsuario));

// Ejercicio2-------------------------------------------------------------------------------------------------

// Solicitamos las tres notas al usuario y las convertimos a números decimales
let nota1 = parseFloat(prompt("Ingresa la primera nota:"));
let nota2 = parseFloat(prompt("Ingresa la segunda nota:"));
let nota3 = parseFloat(prompt("Ingresa la tercera nota:"));

// Mostramos el resultado del cálculo del promedio
alert(calcularPromedio(nota1, nota2, nota3));
console.log(calcularPromedio(nota1, nota2, nota3));

// Ejercicio3-------------------------------------------------------------------------------------------------

// Solicitamos un número al usuario
let numeroIngresado = parseInt(prompt("Ingresa un número:"));

// Ejecutamos la función para imprimir los números en consola
contarHasta(numeroIngresado);

// Ejercicio4-------------------------------------------------------------------------------------------------

// Solicitamos al usuario la cantidad de productos y el precio unitario
let cantidad = parseFloat(prompt("Ingrese la cantidad de productos:"));
let precioUnitario = parseFloat(prompt("Ingrese el precio unitario del producto:"));

// Calculamos el subtotal, el IVA y el total
let subtotal = calcularSubtotal(cantidad, precioUnitario);
let iva = calcularIVA(subtotal);
let total = calcularTotal(subtotal, iva);

// Mostramos los resultados
alert(`Resumen de la compra:
- Subtotal: $${subtotal}
- IVA (19%): $${iva}
- Total a pagar: $${total}`);
console.log(`Resumen de la compra:
- Subtotal: $${subtotal}
- IVA (19%): $${iva}
- Total a pagar: $${total}`);

//Ejercicio5-------------------------------------------------------------------------------------------------

// Solicitamos al usuario un número
let entrada = parseInt(prompt("Ingresa un número para verificar si es primo:"));

// Mostramos el resultado
alert(mostrarResultado(entrada));
console.log(mostrarResultado(entrada));