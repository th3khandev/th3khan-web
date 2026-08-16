---
translationKey: worklog
title: "worklog"
description: "Bitácora de trabajo en SQLite, sin servidor ni dependencias externas."
problem: "El gestor de tareas solo conoce lo que tiene una tarea creada, así que revisiones, reuniones y soporte nunca se registran y al reportar horas siempre faltan cosas."
decision: "Plugin local con `node:sqlite`: sin servidor que mantener, sin dependencias que compilar y sin datos saliendo de la máquina."
result: "Registro completo del día, incluido el trabajo que no cabe en ninguna tarea."
year: 2026
stack: ["Node", "SQLite", "TypeScript"]
featured: true
order: 1
draft: true
---

Caso semilla para validar la colección. El contenido real llega en M17.
