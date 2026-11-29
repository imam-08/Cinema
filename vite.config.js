import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import fs from "node:fs";
import path from "node:path";

const dossierProjet = path.dirname(fileURLToPath(import.meta.url));
function pageErreur404() {
    return {
        name: "page-erreur-404",
        configureServer(server) {
            server.middlewares.use((req, res, next) => {
                const chemin = req.url.split("?")[0];
                const pagesExistantes = [
                    "/",
                    "/index.html",
                    "/search.html",
                    "/movie.html",
                    "/page404.html"
                ];
                if (chemin.endsWith(".html") && !pagesExistantes.includes(chemin)) {
                    res.statusCode = 404;
                    res.setHeader("Content-Type", "text/html; charset=utf-8");
                    res.end(fs.readFileSync(path.resolve("page404.html"), "utf-8"));
                    return;
                }
                next();
            });
        }
    };
}
export default defineConfig({
    plugins: [pageErreur404()],
    build: {
        rollupOptions: {
            input: {
                accueil: path.resolve(dossierProjet, "index.html"),
                recherche: path.resolve(dossierProjet, "search.html"),
                film: path.resolve(dossierProjet, "movie.html"),
                erreur404: path.resolve(dossierProjet, "page404.html")
            }
        }
    }
});
