// Configuración de Babel para Jest.
//
// Stryker 10 usa su propia copia de @babel/core 8 para instrumentar el código.
// Nuestro @babel/preset-env es 7, así que cargarlo desde la copia de Babel 8
// provoca el error BABEL_VERSION_UNSUPPORTED. Cuando Stryker está ejecutando,
// devolvemos una configuración vacía: Babel 8 solo necesita parsear ESM y no
// necesita transformarlo. Jest sigue usando el preset de abajo.

const ejecutandoStryker =
  process.env.npm_lifecycle_event === "test:mutation" ||
  process.argv.some((arg) => /(?:^|[\\/])stryker(?:\.|$)/i.test(arg));

module.exports = ejecutandoStryker
  ? {}
  : {
      presets: [["@babel/preset-env", { targets: { node: "current" } }]],
    };
