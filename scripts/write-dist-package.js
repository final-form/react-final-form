const { writeFileSync } = require("fs");
const { basename } = require("path");
const { name, main, module: esm, typings } = require("../package.json");

const manifest = {
  name,
  main: basename(main),
  module: basename(esm),
  types: basename(typings),
};

writeFileSync("dist/package.json", JSON.stringify(manifest) + "\n");
