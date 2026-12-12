// Instala o kit como um app instalaria (pacote, não link) e gera o build.
import { execSync } from "node:child_process";
import { readdirSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";

const cwd = fileURLToPath(new URL(".", import.meta.url));
const run = (command) => execSync(command, { cwd, stdio: "inherit" });
const tarballs = () => readdirSync(cwd).filter((file) => file.endsWith(".tgz"));
const removeTarballs = () => tarballs().forEach((file) => rmSync(new URL(file, import.meta.url)));

removeTarballs();
rmSync(new URL(".next", import.meta.url), { recursive: true, force: true });
run("npm pack ../.. --silent");
run("npm install --no-audit --no-fund --no-package-lock");
run(`npm install --no-save --no-audit --no-fund --no-package-lock ./${tarballs()[0]}`);
removeTarballs();
run("npm run build");
