import { contarPalabras, esPar, sumar } from "../src/utilidades.js";
import { renderizarLista } from "../src/dom.js"; 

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
  it("suma dos números positivos", () => {
    expect(sumar(2, 2)).toBe(4);
  });

  it("suma dos números negativos", () => {
    expect(sumar(-1, -1)).toBe(-2);
  });

  it("suma un número positivo y uno negativo", () => {
    expect(sumar(10, -5)).toBe(5);
  });
});

describe("esPar", () => {
  it("detecta pares", () => {
    expect(esPar(2)).toBe(true);
    expect(esPar(4)).toBe(true);
  });

  it("detecta pares negativos", () => {
    expect(esPar(-2)).toBe(true);
    expect(esPar(-4)).toBe(true);
  });


  it("detecta impares", () => {
    expect(esPar(3)).toBe(false);
    expect(esPar(5)).toBe(false);
  });

  it("detecta impares negativos", () => {
    expect(esPar(-3)).toBe(false);
    expect(esPar(-5)).toBe(false);
  })
});

describe("contarPalabras", () =>{
  it("devuelve 0 con una cadena vacía o solo espacios", () => {
    expect(contarPalabras("")).toBe(0);
    expect(contarPalabras("   ")).toBe(0);
  })
});

describe("renderizarLista", () => {
  it("crea una lista con clase lista-tareas y los elementos indicados", () => {
    const contenedor = document.createElement("div");
    const lista = renderizarLista(contenedor, ["Uno", "Dos"]);

    expect(lista.tagName).toBe("UL");
    expect(lista.className).toBe("lista-tareas");
    expect(contenedor.querySelector("ul")).toBe(lista);
    const items = contenedor.querySelectorAll("li");
    expect(items).toHaveLength(2);
    expect(items[0].textContent).toBe("Uno");
    expect(items[1].textContent).toBe("Dos");
  });

  it("limpia el contenido anterior del contenedor", () => {
    const contenedor = document.createElement("div");
    contenedor.innerHTML = "<p>Contenido previo</p>";

    renderizarLista(contenedor, ["Nuevo"]);

    expect(contenedor.querySelector("p")).toBeNull();
    expect(contenedor.textContent).toBe("Nuevo");
    expect(contenedor.querySelectorAll("li")).toHaveLength(1);
  });

  it("renderiza una lista vacía si no hay elementos", () => {
    const contenedor = document.createElement("div");
    const lista = renderizarLista(contenedor, []);

    expect(lista.tagName).toBe("UL");
    expect(lista.children).toHaveLength(0);
  });
});