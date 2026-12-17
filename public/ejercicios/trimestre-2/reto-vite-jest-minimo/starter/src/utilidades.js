/**
 * Funciones puras que usaremos como banco de pruebas.
 * No tocan el DOM ni el estado global: son ideales para testear.
 */

export function sumar(a, b) {
  return a + b;
}

export function esPar(numero) {
  return numero % 2 === 0;
}

export function invertirTexto(texto) {
  return texto.split("").reverse().join("");
}

export function calcularPromedio(numeros) {
  if (numeros.length === 0) return 0;
  const suma = numeros.reduce((total, valor) => total + valor, 0);
  return Math.round((suma / numeros.length) * 100) / 100;
}

export function contarPalabras(texto) {
  const limpio = texto.trim();
  if (limpio === "") return 0;
  return limpio.split(/\s+/).length;
}
