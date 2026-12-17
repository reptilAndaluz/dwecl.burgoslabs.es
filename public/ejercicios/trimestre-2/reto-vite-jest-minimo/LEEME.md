# Reto Vite + Vitest + Jest — versión mínima descargable

Este ZIP contiene **solo lo necesario para ejecutar los tests**. No incluye `node_modules`, documentación PDF ni capturas.

```text
reto-vite-jest-minimo/
├─ LEEME.md                    ← este archivo
├─ verificar-solucion.ps1      ← comprueba la solución en verde (opcional)
├─ verificar-solucion.cmd      ← atajo para Windows
├─ starter/                    ← proyecto base (empieza en rojo a propósito)
└─ solucion/tests/             ← tests de referencia en verde
```

## 1. Instalar (una sola vez)

Abre PowerShell o Terminal en la carpeta `starter` y ejecuta:

```powershell
npm ci
```

> Si `npm ci` da problemas, usa `npm install`.

Requiere **Node 20 o superior** (`node -v` para comprobarlo).

## 2. Estado inicial esperado

Desde `starter`:

```powershell
npm run test:ejemplo   # 6 passed (el ejemplo sí está en verde)
npm test               # 6 failed | 12 passed (el reto empieza rojo)
npm run test:jest      # lo mismo con Jest
```

Ese fallo es intencionado: hay que completar los `TODO` de `tests/guiado.test.js` y arreglar `tests/reto-autonomo.test.js`.

## 3. Comandos disponibles

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Arranca la app con Vite. |
| `npm run test:ejemplo` | Ejemplo completo en verde. |
| `npm run test:guiado` | Reto guiado (TODO). |
| `npm run test:reto` | Reto autónomo. |
| `npm test` | Suite completa con Vitest. |
| `npm run test:jest` | Suite completa con Jest. |
| `npm run coverage` | Cobertura con Vitest. |
| `npm run coverage:jest` | Cobertura con Jest. |
| `npm run test:mutation` | Stryker (solo con la suite en verde). |

## 4. Verificar la solución sin romper el starter

Desde la **raíz del ZIP** (el nivel donde está `LEEME.md`):

```powershell
powershell -ExecutionPolicy Bypass -File .\verificar-solucion.ps1
```

O simplemente haz doble clic en `verificar-solucion.cmd`.

El script:

1. Guarda una copia de `starter/tests`.
2. Copia los tests de `solucion/tests` dentro de `starter/tests`.
3. Ejecuta `npm test`, `npm run test:jest` y `npm run test:mutation`.
4. Restaura los tests originales del starter automáticamente.

Resultado esperado:

```text
Tests:       32 passed, 32 total        (Vitest)
Test Suites: 3 passed, 3 total          (Jest)
Tests:       32 passed, 32 total        (Jest)
All files      | 100.00 |  100.00 |       36 |         0 |          0 |        0 |        0 |
```

> La línea intermedia de Stryker puede mostrar `94% ... 29/36 tested` mientras termina; la tabla final y el mensaje `Final mutation score of 100.00` son el resultado definitivo.

El informe de mutación se genera en:

```text
starter/reports/mutation/mutation.html
```

## 5. Notas importantes

- Stryker tarda alrededor de 1 minuto y **exige que la suite base esté en verde**. Si los tests del starter están rojos, verás `There were failed tests in the initial test run`: es comportamiento esperado, no un error de instalación.
- `babel.config.cjs` incluye una guarda para evitar el conflicto entre Babel 7 (Jest) y Babel 8 (Stryker). No la elimines.
- Para resolver el reto por tu cuenta, trabaja solo en `starter/tests/`; no modifiques `starter/src/`.
