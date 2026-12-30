import { spawnSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const value = process.argv[2] || process.env.SITE_URL;
if (!value) {
  console.error("Indica el dominio definitivo: npm run qr -- https://dominio-del-bar.es/");
  process.exit(1);
}
let url;
try {
  url = new URL(value);
  if (url.protocol !== "https:" || url.pathname !== "/" || url.search || url.hash ||
      url.username || url.password || url.hostname === "localhost" ||
      !url.hostname.includes(".") || url.hostname.endsWith(".example") ||
      url.hostname === "example.com" || url.hostname === "example.org") throw Error();
} catch {
  console.error("Se requiere una URL HTTPS válida y permanente del sitio, sin ruta ni parámetros.");
  process.exit(1);
}
const directory = resolve("docs/proyecto/qr");
mkdirSync(directory, { recursive: true });
// npx instala/ejecuta una versión fijada de node-qrcode al generar el material.
// En Windows se invoca npm a través de su CLI JS para evitar interpolar la URL en un shell.
const npmPath = process.env.npm_execpath;
if (!npmPath) {
  console.error("Ejecuta este script mediante npm run qr.");
  process.exit(1);
}
for (const [kind, name, extra] of [
  ["svg", "jaratusas-carta.svg", []],
  ["png", "jaratusas-carta.png", ["-w", "1024"]],
]) {
  const result = spawnSync(process.execPath, [
    npmPath, "exec", "--yes", "--package=qrcode@1.5.4", "--",
    "qrcode", "-t", kind, "-e", "M", "-q", "4", ...extra,
    "-o", resolve(directory, name), url.href,
  ], { stdio: "inherit", shell: false });
  if (result.error || result.status !== 0) {
    console.error("No se pudo generar el QR. Comprueba el acceso al registro de npm.");
    process.exit(1);
  }
  console.log("Generado:", resolve(directory, name));
}
