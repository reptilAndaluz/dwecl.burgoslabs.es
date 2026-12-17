import { esPar, sumar } from "../src/utilidades.js";

/**
 * RETO AUTÓNOMO
 * Esta suite tiene problemas a propósito:
 *   - una aserción incorrecta;
 *   - tests duplicados y con nombres poco claros;
 *   - un test que no comprueba nada;
 *   - poca cobertura: faltan funciones y casos borde.
 *
 * Tu tarea: refactorizarla y ampliarla hasta cubrir src/utilidades.js y src/dom.js.
 * Ejecuta con: npm run test:reto
 */

describe("sumar", () => {
  it("suma dos números", () => {
    expect(sumar(2, 2)).toBe(5);
  });

  it("suma dos números", () => {
    expect(sumar(1, 1)).toBe(2);
  });

  it("funciona", () => {
    sumar(10, 5);
  });
});

describe("esPar", () => {
  it("detecta pares", () => {
    expect(esPar(2)).toBe(true);
    expect(esPar(4)).toBe(true);
  });

  it("detecta impares", () => {
    expect(esPar(3)).toBe(false);
  });
});
