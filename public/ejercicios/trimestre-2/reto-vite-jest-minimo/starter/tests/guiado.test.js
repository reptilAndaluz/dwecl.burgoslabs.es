import {
  calcularPromedio,
  contarPalabras,
  invertirTexto,
} from "../src/utilidades.js";

/**
 * RETO GUIADO
 * Completa los tests marcados con TODO.
 * No cambies el código de src/: el objetivo es describir el comportamiento.
 * Ejecuta con: npm run test:guiado
 */

describe("invertirTexto", () => {
  it("invierte una palabra", () => {
    expect(invertirTexto("hola")).toBe("aloh");
  });

  it("devuelve una cadena vacía al invertir una cadena vacía", () => {
    // TODO: escribe la aserción con expect.
    throw new Error("TODO: completa el test de cadena vacía");
  });

  it("invierte una frase conservando los espacios", () => {
    // TODO: comprueba el resultado de invertir "uno dos".
    throw new Error("TODO: completa el test de la frase");
  });
});

describe("calcularPromedio", () => {
  it("calcula el promedio de una lista de números", () => {
    // TODO: el promedio de [7, 8, 9] es 8.
    throw new Error("TODO: completa el test del promedio");
  });

  it("devuelve 0 cuando la lista está vacía", () => {
    // TODO: comprueba el caso borde.
    throw new Error("TODO: completa el test de la lista vacía");
  });
});

describe("contarPalabras", () => {
  it("cuenta las palabras separadas por un espacio", () => {
    expect(contarPalabras("vite jest vitest")).toBe(3);
  });

  it("ignora espacios repetidos y espacios al inicio o al final", () => {
    // TODO: comprueba "  aprender   a   testear  " (3 palabras).
    throw new Error("TODO: completa el test de espacios repetidos");
  });
});
