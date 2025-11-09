// Importa la función el módulo personalizado
import { saludoPersonalizado } from "./ejercicio1.js";
import { calcularPromedio } from "./ejercicio2.js";
import { contarHasta } from "./ejercicio3.js";
import { calcularSubtotal, calcularIVA, calcularTotal } from "./ejercicio4.js";
import { validarNumero, contarDivisores, mostrarResultado } from "./ejercicio5.js";

// Reexporta la función para que pueda ser importada desde este archivo
export * from "./ejercicio1.js";
export * from "./ejercicio2.js";
export * from "./ejercicio3.js";
export * from "./ejercicio4.js";
export * from "./ejercicio5.js";