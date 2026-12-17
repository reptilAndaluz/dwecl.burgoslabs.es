/**
 * Renderiza una lista dentro de un contenedor.
 * Limpia el contenido anterior para que la función sea predecible.
 */
export function renderizarLista(contenedor, elementos) {
  contenedor.innerHTML = "";

  const lista = document.createElement("ul");
  lista.className = "lista-tareas";

  for (const texto of elementos) {
    const item = document.createElement("li");
    item.textContent = texto;
    lista.appendChild(item);
  }

  contenedor.appendChild(lista);
  return lista;
}
