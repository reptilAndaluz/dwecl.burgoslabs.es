import { esPar, sumar } from "../src/utilidades.js";

/**
 * EJEMPLO COMPLETO
 * Este archivo es el modelo: estructura, nombres y casos.
 * Ejecútalo con: npm run test:ejemplo
 */

describe("sumar", () => {
  it("suma dos números positivos", () => {
    expect(sumar(2, 3)).toBe(5);
  });

  it("suma un número negativo y uno positivo", () => {
    expect(sumar(-4, 10)).toBe(6);
  });

  it("suma dos números decimales", () => {
    expect(sumar(0.1, 0.2)).toBeCloseTo(0.3);
  });
});

describe("esPar", () => {
  it("devuelve true para un número par", () => {
    expect(esPar(8)).toBe(true);
  });

  it("devuelve false para un número impar", () => {
    expect(esPar(7)).toBe(false);
  });

  it("considera el cero como par", () => {
    expect(esPar(0)).toBe(true);
  });
});
