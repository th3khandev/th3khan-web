---
translationKey: worklog-sqlite
title: "Una bitácora de trabajo en SQLite sin servidor ni dependencias"
description: "El trabajo que no cabe en una tarea no se registra, y al reportar horas siempre falta algo. Un plugin pequeño para arreglarlo."
pubDate: 2026-07-07
category: architecture
tags: ["sqlite", "node", "herramientas"]
draft: true
---

El gestor de tareas solo sabe de lo que tiene ticket. Las revisiones, las reuniones, el soporte de media hora, la ayuda a un compañero: nada de eso existe para el sistema, y al final de la semana el reporte de horas no cuadra con el día que realmente tuviste.

## Por qué un archivo y no un servicio

El registro es personal y cabe en un archivo. Un servicio significaría cuenta, red, latencia y una dependencia más que mantener para resolver algo que un archivo local resuelve entero.

Con `node:sqlite` en el runtime tampoco hay que compilar nada al instalar, que era la otra razón por la que estas herramientas terminan abandonadas.

## Lo que hace

Anotar en una línea, consultar por rango de fechas y exportar lo del día cuando toca reportar. Nada más. Una herramienta que hace tres cosas se usa; una que hace quince se configura una vez y se olvida.

## Lo que aprendí

Que el valor no estaba en la base de datos sino en bajar el coste de anotar a casi cero. Si registrar algo cuesta abrir una pestaña, no se registra.
