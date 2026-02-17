let precioBase = 2000;
let recargoTotal = 0;

let edad = parseInt(prompt("Ingrese la edad del asegurado:"));

if (edad < 18) {
    console.log("No se puede asegurar a menores de edad.");
} else {

    if (edad >= 18 && edad <= 24) {
        recargoTotal += precioBase * 0.10;
    } else if (edad >= 25 && edad <= 49) {
        recargoTotal += precioBase * 0.20;
    } else if (edad >= 50) {
        recargoTotal += precioBase * 0.30;
    }

    let casado = prompt("¿Está casado? (si/no)");

    if (casado.toLowerCase() === "si") {

        let edadConyuge = parseInt(prompt("Ingrese la edad del cónyuge:"));

        if (edadConyuge >= 18 && edadConyuge <= 24) {
            recargoTotal += precioBase * 0.10;
        } else if (edadConyuge >= 25 && edadConyuge <= 49) {
            recargoTotal += precioBase * 0.20;
        } else if (edadConyuge >= 50) {
            recargoTotal += precioBase * 0.30;
        }
    }

    let hijos = parseInt(prompt("¿Cuántos hijos tiene?"));
    recargoTotal += hijos * (precioBase * 0.20);

    let total = precioBase + recargoTotal;

    console.log("El total de la cotización es: Q." + total);
}
