---
translationKey: agent-fleet
title: "Cinco agentes dentro de un equipo real"
description: "Flota con rol, modelo y canal propios por agente, cada uno con su gateway y su volumen de trabajo, sobre VPS con Docker rootless."
problem: "Un asistente genérico compartido por todo el equipo no sirve: nadie sabe qué puede pedirle, nadie confía en lo que responde y el coste llega en una sola factura sin dueño."
decision: "Un agente por función, cada uno con su propio rol, su modelo, su canal y su clave de gateway. Aislados en contenedores rootless, con red privada y sin acceso al equipo de nadie."
result: "Cinco agentes en producción con coste atribuible por función y un servidor que cabe en un VPS pequeño."
year: 2026
category: ai
role: "Arquitectura y operación"
status: "Anonimizado, sin código de cliente"
stack: ["Docker", "Tailscale", "MySQL", "Discord"]
article: "cinco-agentes-en-mi-equipo"
featured: true
order: 2
---

## La separación que sostiene todo

Cada agente corre en su propio contenedor sin privilegios y solo ve lo que necesita. El que atiende al equipo por chat no tiene terminal; el que ejecuta tareas no tiene canal público.

## Lo que se rompió

La mayoría de los fallos no fueron del modelo: fueron de operación. Un contenedor sin límite de memoria, una clave rotada sin actualizar el secreto, un canal que reintentaba cada fallo hasta duplicar el gasto de un día.
