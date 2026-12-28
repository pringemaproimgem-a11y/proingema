import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

import { SERVICES } from "../lib/data/services.ts";

test("el catálogo presenta las fotos seleccionadas de los seis servicios", () => {
  assert.deepEqual(SERVICES.map((service) => path.basename(service.image)), [
    "spt-campo.jpg",
    "estudio-geofisico.jpg",
    "muestras-mezcla.jpg",
    "spt-urbano.jpg",
    "monitoreo-ambiental.jpg",
    "equipo-geofisica.jpg",
  ]);
  for (const { image } of SERVICES) {
    assert.ok(readFileSync(path.join("public", image)).length > 0);
  }
});

test("la portada usa fotografías locales y carga primero el hero", () => {
  const heroSource = readFileSync(
    path.join(process.cwd(), "components", "home", "Hero.tsx"),
    "utf8",
  );
  const aboutSource = readFileSync(
    path.join(process.cwd(), "components", "home", "AboutTeaser.tsx"),
    "utf8",
  );

  assert.match(heroSource, /home-hero/);
  assert.match(heroSource, /priority/);
  assert.match(aboutSource, /home-about/);
  assert.doesNotMatch(heroSource, /images\.unsplash\.com/);
  assert.doesNotMatch(aboutSource, /images\.unsplash\.com/);
});
