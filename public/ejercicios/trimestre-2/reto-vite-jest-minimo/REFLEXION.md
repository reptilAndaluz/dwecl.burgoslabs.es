# Reflexión — Reto Vite + Vitest + Jest

## Qué he hecho

- **Reto guiado (`tests/guiado.test.js`):** completé las 5 aserciones pendientes (`TODO`) para comprobar el comportamiento de `invertirTexto`, `calcularPromedio` y `contarPalabras`, sin modificar el código de `src/`.
- **Reto autónomo (`tests/reto-autonomo.test.js`):**
  - Corregí la aserción incorrecta (`sumar(2, 2)` esperaba `5` en lugar de `4`).
  - Eliminé duplicidades, el test sin `expect` y renombré los casos con descripciones claras (positivos, negativos y signos mixtos).
  - Amplié `esPar` con números negativos y añadí el caso borde de cadena vacía y solo espacios en `contarPalabras` (línea 26 de `src/utilidades.js`).
  - Añadí la suite de `renderizarLista` (`src/dom.js`) para verificar la creación de `ul.lista-tareas`, los `li` generados, el valor devuelto, la limpieza del contenido previo y el caso de lista vacía.

## Qué he aprendido

- **Diferencia entre cobertura y calidad de los tests:** tras añadir los tests de `contarPalabras` y `renderizarLista`, Vitest ya marcaba **100%** de cobertura en sentencias, ramas, funciones y líneas. Sin embargo, al pasar Stryker apareció **1 mutante superviviente** (`97.22%`, 35/36) en `src/dom.js`: cambiar `contenedor.innerHTML = ""` por `contenedor.innerHTML = "Stryker was here!"` no hacía fallar el test porque solo se comprobaba que el `<p>` anterior ya no existía.
- **Aserciones precisas:** añadir `expect(contenedor.textContent).toBe("Nuevo")` (confirmando que no queda texto residual en el contenedor) eliminó el último mutante y dejó Stryker en **100.00%** (36/36).
- **Convivencia de herramientas:** ejecutar la misma suite con Vitest y Jest (junto con `jsdom` para el DOM y Stryker para mutación) ayuda a detectar fallos de configuración y a confiar en que los tests realmente validan el comportamiento esperado.

## Resultados finales

- **Vitest (`npm run coverage`):** 3/3 archivos, 24/24 tests en verde · 100% Stmts / Branch / Funcs / Lines.
- **Jest (`npm run test:jest`):** 3/3 suites, 24/24 tests en verde.
- **Stryker (`npm run test:mutation`):** 100.00% mutation score (36/36 eliminados, 0 supervivientes).
