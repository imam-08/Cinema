import { defineConfig } from "vite";
import fs from "node:fs";
import path from "node:path";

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
                if (
                    chemin.endsWith(".html") &&
                    !pagesExistantes.includes(chemin)
                ) {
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
    plugins: [pageErreur404()]
});
