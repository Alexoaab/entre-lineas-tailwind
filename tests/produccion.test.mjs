import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import sharp from "sharp";

const files = readdirSync("dist");
const read = (file) => readFileSync("dist/" + file, "utf8");
const pages = files.filter((file) => file.endsWith(".html")).sort();

// Parcel puede omitir las comillas de los atributos en producción.
function attributes(html, name) {
  const pattern = new RegExp(`\\s${name}=(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "g");
  return Array.from(html.matchAll(pattern), (match) => match[1] ?? match[2] ?? match[3]);
}

test("La compilación contiene las tres páginas de la PEC3", () => {
  assert.deepEqual(pages, ["index.html", "ponentes.html", "talleres.html"]);
  assert.ok(!files.some((file) => file.endsWith(".map")), "Hay mapas de desarrollo en dist");
});

test("Las hojas de estilos están compiladas", () => {
  const styles = files.filter((file) => file.endsWith(".css"));
  assert.ok(styles.length > 0);
  for (const file of styles) {
    assert.doesNotMatch(read(file), /@(apply|theme|reference|tailwind)\b/, file);
  }
});

test("Las dimensiones de los nueve retratos coinciden con las del HTML", async () => {
  const images = read("ponentes.html").match(/<img\b[^>]*>/g) ?? [];
  assert.equal(images.length, 9);
  for (const tag of images) {
    const [file] = attributes(tag, "src");
    const { width, height } = await sharp("dist/" + file).metadata();
    assert.equal(Number(attributes(tag, "width")[0]), width, file);
    assert.equal(Number(attributes(tag, "height")[0]), height, file);
  }
});

for (const page of pages) {
  test(page + " contiene las plantillas resueltas y destinos locales válidos", () => {
    const html = read(page);
    assert.doesNotMatch(html, /<include\b|\{\{/);
    for (const element of ["header", "main", "h1", "footer"]) {
      assert.equal(html.match(new RegExp("<" + element + "\\b", "g"))?.length, 1, element);
    }

    const ids = attributes(html, "id");
    assert.equal(new Set(ids).size, ids.length, "Hay identificadores duplicados");
    for (const attr of ["aria-controls", "aria-labelledby"]) {
      for (const value of attributes(html, attr)) {
        for (const id of value.split(/\s+/)) assert.ok(ids.includes(id), id);
      }
    }

    for (const link of [...attributes(html, "src"), ...attributes(html, "href")]) {
      const url = new URL(link, "https://local.invalid/" + page);
      if (url.origin !== "https://local.invalid") continue;
      const file = decodeURIComponent(url.pathname.slice(1));
      assert.ok(existsSync("dist/" + file), link);
      if (url.hash) assert.ok(attributes(read(file), "id").includes(url.hash.slice(1)), link);
    }
  });
}
