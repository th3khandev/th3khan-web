---
translationKey: pr-review-dimensions
title: "Revisar PRs con IA en seis dimensiones sin volver loco al equipo"
description: "Por qué un solo comentario y no doce, y por qué cada dimensión es su propio status check en lugar de un veredicto único."
pubDate: 2026-06-23
category: team
tags: ["revisión", "ci", "equipo"]
draft: true
---

La primera versión dejaba doce comentarios por pull request. Técnicamente correctos casi todos. El equipo dejó de leerlos en dos semanas, que es exactamente lo que pasa cuando una herramienta habla más que las personas.

## Un comentario, seis dimensiones

La segunda versión deja **uno solo**, con seis bloques: corrección, seguridad, rendimiento, pruebas, estilo y claridad. Cada bloque dice qué encontró o que no encontró nada.

Un comentario se lee. Doce se colapsan.

## Por qué cada dimensión es su propio check

Un veredicto único obliga a elegir entre bloquear por todo o no bloquear por nada. Separando cada dimensión en su propio status check, seguridad puede bloquear el merge mientras estilo solo informa, y esa decisión queda escrita en la configuración del repositorio en vez de en la cabeza de quien revisa.

## Lo que no delegué

Aprobar. La revisión automática señala; la persona decide. En el momento en que un bot puede aprobar su propio criterio, el proceso deja de tener a nadie mirando.
