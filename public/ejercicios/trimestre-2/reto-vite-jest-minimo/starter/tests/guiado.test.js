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
    expect(invertirTexto("")).toBe("");
  });

  it("invierte una frase conservando los espacios", () => {
    expect(invertirTexto("uno dos")).toBe("sod onu");
  });
});

describe("calcularPromedio", () => {
  it("calcula el promedio de una lista de números", () => {
    expect(calcularPromedio([7, 8, 9])).toBe(8);
  });

  it("devuelve 0 cuando la lista está vacía", () => {
    expect(calcularPromedio([])).toBe(0);
  });
});

describe("contarPalabras", () => {
  it("cuenta las palabras separadas por un espacio", () => {
    expect(contarPalabras("vite jest vitest")).toBe(3);
  });

  it("ignora espacios repetidos y espacios al inicio o al final", () => {
    expect(contarPalabras("  aprender   a   testear  ")).toBe(3);
  });
});
