---
translationKey: five-agents-team
title: "Cinco agentes de IA trabajando en mi equipo: qué hace cada uno y qué se rompió"
description: "Diagrama de la flota, coste mensual real del servidor y tres fallos concretos con lo que costaron."
pubDate: 2026-07-21
category: agents
tags: ["agentes", "operación", "infraestructura"]
draft: true
---

Tener un asistente para todo el equipo no funcionó. Nadie sabía qué pedirle, nadie confiaba en lo que respondía y el coste llegaba en una factura sola, sin dueño.

Lo que sí funcionó fue partirlo: **un agente por función**, cada uno con su rol, su modelo, su canal y su propia clave de gateway.

## La separación

Cada agente corre en su contenedor sin privilegios y ve solo lo suyo. El que atiende por chat no tiene terminal. El que ejecuta tareas no tiene canal público. No es una regla escrita en un prompt: son dos procesos distintos, y el primero no puede convertirse en el segundo porque no tiene con qué.

## Tres cosas que se rompieron

Ninguna fue culpa del modelo.

Un contenedor sin límite de memoria se llevó por delante al vecino. Una clave rotada sin actualizar el secreto dejó a un agente respondiendo errores durante horas sin que nadie lo notara. Y un canal que reintentaba cada fallo duplicó el gasto de un día antes de que saltara el tope.

## El coste

Todo esto cabe en un VPS pequeño. Lo caro no es el servidor: son los tokens, y solo se vuelven caros cuando algo reintenta en bucle. El tope de gasto diario no es una optimización, es el freno de mano.
