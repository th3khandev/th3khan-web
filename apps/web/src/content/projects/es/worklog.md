---
translationKey: worklog
title: "worklog"
description: "Bitácora de trabajo en SQLite, sin servidor ni dependencias externas."
problem: "El gestor de tareas solo conoce lo que tiene una tarea creada, así que revisiones, reuniones y soporte nunca se registran y al reportar horas siempre faltan cosas."
decision: "Plugin local con `node:sqlite`: sin servidor que mantener, sin dependencias que compilar y sin datos saliendo de la máquina."
result: "Registro completo del día, incluido el trabajo que no cabe en ninguna tarea."
year: 2026
category: open-source
role: "Autor"
status: "Público"
stack: ["Node", "SQLite", "TypeScript"]
repo: "https://github.com/th3khandev"
article: "bitacora-sqlite-sin-servidor"
featured: true
order: 3
---

## Por qué SQLite y no un servicio

El registro es personal y cabe en un archivo. Un servicio significaría cuenta, red, latencia y una dependencia más que mantener para resolver algo que un archivo local resuelve entero.

`node:sqlite` llegó en el runtime, así que tampoco hay que compilar nada al instalar.

<!-- TODO(anthony): point `repo` at the exact repository before publishing. -->
