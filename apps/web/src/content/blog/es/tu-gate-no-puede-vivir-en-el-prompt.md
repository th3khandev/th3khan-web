---
translationKey: gate-not-in-prompt
title: "Tu gate no puede vivir en el prompt"
description: "Una instrucción del sistema es una sugerencia; una restricción en base de datos es una garantía. Cómo bloqueé el envío de tareas incompletas donde de verdad se puede bloquear."
pubDate: 2026-08-14
category: agents
tags: ["agentes", "arquitectura", "gates"]
featured: true
draft: true
---

Durante meses la regla vivió donde vive casi siempre: en el prompt del sistema. «No envíes una tarea si falta información obligatoria.» El agente obedecía casi todas las veces, y ese *casi* es el problema entero.

Un prompt es una sugerencia estadística. Funciona hasta que el contexto se llena, hasta que el usuario insiste, hasta que la instrucción compite con otra que se le parece. Y cuando falla no hay error, no hay excepción, no hay nada en los logs: hay una tarea mal creada que nadie mira hasta que alguien la ejecuta.

## Bajar la regla a la base de datos

La solución no fue escribir mejor el prompt. Fue mover la condición a un sitio donde el agente no tiene voto: una tabla de campos obligatorios por tipo de tarea, y una comprobación en el camino de escritura.

```ts
// lib/gate.ts
export function assertSendable(fields: TaskField[]) {
  const blocking = fields.filter((f) => f.required && f.value === 'UNKNOWN')
  if (blocking.length) throw new GateError(blocking)
}
```

Nadie la esquiva: ni la interfaz, ni una petición directa a la API, ni un usuario con rol de administrador. No hay una ruta alternativa porque no existe otra puerta.

> Si la regla puede describirse con una condición, no pertenece al prompt.

La diferencia práctica es de categoría, no de grado. Con la regla en el prompt, el porcentaje de acierto es un número que se mueve solo cuando cambias de modelo. Con la regla en el esquema, el porcentaje es cien y deja de ser un número interesante.

## Qué se queda en el prompt

No todo baja. El prompt sigue siendo el sitio correcto para lo que es criterio y no condición: cómo redactar la descripción, qué tono usar con el equipo, cuándo conviene partir una historia en dos. Nada de eso se puede expresar como una comprobación, y forzarlo produce reglas rígidas que el equipo termina esquivando.

La pregunta que uso para decidir es simple: **¿puedo escribir esto como un `if` que devuelva verdadero o falso sin ambigüedad?** Si la respuesta es sí, es un gate y va al código. Si es no, es criterio y va al prompt.

## Lo que se gana además

Al bajar la regla al esquema aparecieron dos efectos que no buscaba.

El primero: toda operación pasa por la cuenta de servicio del agente, así que la auditoría de autoría deja de ser opcional. Una operación que no puede registrarse falla, y saber qué escribió el agente y qué escribió una persona dejó de depender de la memoria de nadie.

El segundo: solo un archivo importa el SDK del proveedor. Cambiar de modelo o de proveedor pasó a ser escribir una clase, no reescribir la aplicación. Eso no era el objetivo, pero es la consecuencia natural de tener la lógica fuera del prompt.

## El coste

Hay uno y conviene decirlo. Un gate en base de datos es más lento de cambiar que una línea en un prompt: hay migración, hay despliegue, hay que pensarlo antes. Esa fricción es exactamente lo que hace que la regla se cumpla, y también lo que hace que un gate mal diseñado duela más.

Por eso no todo debe ser un gate. Solo lo que, si falla en silencio, alguien descubre demasiado tarde.
