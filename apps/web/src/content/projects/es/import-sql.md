---
translationKey: import-sql
title: "import-sql"
description: "Herramienta para importar volcados .sql grandes cuando phpMyAdmin se rinde. Pública, con tráfico orgánico constante."
problem: "Importar un volcado de varios cientos de megas por phpMyAdmin falla por límite de subida, por tiempo de ejecución o por memoria, y casi nunca dice cuál de los tres."
decision: "Un script que lee el archivo por trozos y ejecuta sentencia a sentencia, con progreso visible y reanudación, sin depender de la configuración del hosting."
result: "Herramienta pública que sigue recibiendo tráfico orgánico años después de publicarla."
year: 2021
category: open-source
role: "Autor"
status: "Público"
stack: ["PHP", "MySQL"]
repo: "https://github.com/th3khandev"
order: 4
---

Nació de un problema propio en un hosting compartido y terminó siendo la pieza mía que más gente ha usado sin saber quién la escribió.

<!-- TODO(anthony): confirm the publication year and point `repo` at the exact repository. -->
