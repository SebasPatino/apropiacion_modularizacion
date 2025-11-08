// Función que calcula el promedio de tres notas y retorna un mensaje de aprobación o reprobación
export function calcularPromedio(nota1, nota2, nota3) {
    const promedio = (nota1 + nota2 + nota3) / 3;

    if (promedio >= 3.0) {
        return `Aprobado con un promedio de: ${promedio}`;
    } else {
        return `Reprobado con un promedio de: ${promedio}`;
    }
}