import { PassThrough } from "node:stream";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToPipeableStream } from "react-dom/server";
import { HelmetProvider } from "react-helmet-async";
import { StaticRouter } from "react-router-dom";
import { createServer } from "vite";
import { blogPosts } from "../src/data/blogPosts.js";
import { servicePages } from "../src/data/servicePages.js";

const projectRoot = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const outputDirectory = path.join(projectRoot, "dist");
const routes = [
  { path: "/", output: "index.html" },
  { path: "/service-areas", output: "service-areas.html" },
  { path: "/blog", output: "blog.html" },
  ...blogPosts.map(({ slug }) => ({
    path: `/blog/${slug}`,
    output: `blog-articles/${slug}.html`,
  })),
  ...servicePages.map(({ slug }) => ({
    path: `/services/${slug}`,
    output: `service-pages/${slug}.html`,
  })),
];

function renderRoute(App, route) {
  return new Promise((resolve, reject) => {
    let renderError;
    let stream;

    stream = renderToPipeableStream(
      createElement(
        StaticRouter,
        { location: route.path },
        createElement(HelmetProvider, null, createElement(App)),
      ),
      {
        onAllReady() {
          if (renderError) {
            reject(renderError);
            return;
          }

          const output = new PassThrough();
          const chunks = [];
          output.on("data", (chunk) => chunks.push(chunk));
          output.on("error", reject);
          output.on("end", () => {
            resolve(Buffer.concat(chunks).toString("utf8"));
          });
          stream.pipe(output);
        },
        onShellError: reject,
        onError(error) {
          renderError = error;
        },
      },
    );
  });
}

function createDocument(template, markup, routePath) {
  const rootStart = markup.indexOf('<div class="site-shell">');
  if (rootStart < 0) {
    throw new Error("The prerendered app root could not be located.");
  }

  const head = markup.slice(0, rootStart);
  const body = markup.slice(rootStart);

  const pageTemplate =
    routePath === "/"
      ? template
      : template.replace(
          /<link\b(?=[^>]*\brel=["']preload["'])(?=[^>]*\bas=["']image["'])[^>]*>\s*/gi,
          "",
        );

  return pageTemplate
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, "")
    .replace(/<noscript>[\s\S]*?<\/noscript>/i, "")
    .replace("</head>", `${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
}

const vite = await createServer({
  appType: "custom",
  server: { middlewareMode: true },
});

try {
  const { default: App } = await vite.ssrLoadModule("/src/App.jsx");
  const template = await readFile(
    path.join(outputDirectory, "index.html"),
    "utf8",
  );

  for (const route of routes) {
    const markup = await renderRoute(App, route);
    const document = createDocument(template, markup, route.path);
    const outputPath = path.join(outputDirectory, route.output);
    await mkdir(path.dirname(outputPath), { recursive: true });
    await writeFile(outputPath, document);
    console.log(`Prerendered ${route.path} -> ${route.output}`);
  }
} finally {
  await vite.close();
}
