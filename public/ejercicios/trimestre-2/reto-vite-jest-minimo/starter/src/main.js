import "./estilos.css";
import {
  calcularPromedio,
  contarPalabras,
  esPar,
  invertirTexto,
  sumar,
} from "./utilidades.js";
import { renderizarLista } from "./dom.js";

const resultados = [
  { etiqueta: "sumar(12, 8)", valor: sumar(12, 8) },
  { etiqueta: "esPar(24)", valor: esPar(24) ? "sí" : "no" },
  { etiqueta: "invertirTexto(\"testing\")", valor: invertirTexto("testing") },
  { etiqueta: "calcularPromedio([7, 8, 9])", valor: calcularPromedio([7, 8, 9]) },
  { etiqueta: "contarPalabras(\"vite jest vitest\")", valor: contarPalabras("vite jest vitest") },
];

const panel = document.querySelector("#resultados");
for (const { etiqueta, valor } of resultados) {
  const tarjeta = document.createElement("article");
  tarjeta.className = "tarjeta-resultado";
  tarjeta.innerHTML = `<span>${etiqueta}</span><strong>${valor}</strong>`;
  panel.appendChild(tarjeta);
}

const tareas = ["Instalar dependencias", "Ejecutar Vitest", "Configurar Jest"];
const contenedorTareas = document.querySelector("#tareas");
renderizarLista(contenedorTareas, tareas);

const formulario = document.querySelector("#form-tarea");
const entrada = document.querySelector("#nueva-tarea");

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const texto = entrada.value.trim();
  if (!texto) return;
  tareas.push(texto);
  renderizarLista(contenedorTareas, tareas);
  entrada.value = "";
  entrada.focus();
});
