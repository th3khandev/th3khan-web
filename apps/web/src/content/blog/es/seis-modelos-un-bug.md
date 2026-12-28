---
translationKey: six-models-one-bug
title: "Seis modelos contra el mismo bug: quién lo arregló y cuánto costó"
description: "Datos propios sobre código real. La tabla completa, el diff de cada modelo y el JSON de consumo de una misma tarea de producción."
pubDate: 2026-08-02
category: cost
tags: ["benchmark", "coste", "modelos"]
draft: true
---

Los benchmarks públicos miden lo que es fácil de medir. Ninguno responde la pregunta que de verdad importa cuando eliges modelo para un equipo: **cuánto cuesta arreglar un fallo concreto en un código que ya existe, y si el arreglo sirve.**

Así que hice el mío. Un bug real de producción —un saldo pendiente mal calculado en un reporte— y seis modelos con las mismas condiciones: mismo repositorio, mismo enunciado, mismo criterio de aceptación.

## Las reglas

Ninguna ayuda extra. Ninguna pista sobre dónde estaba el fallo. Un solo intento por modelo. Coste leído del gateway, no estimado. Y un único criterio binario para el resultado: el fallo desaparece o no desaparece.

## Lo que salió

Uno de seis lo arregló. Cuatro entregaron algo parcial que compilaba y parecía razonable. El sexto produjo un diff extenso, seguro de sí mismo, que no tocaba el problema.

Ese último es el dato incómodo: **1,01 $ y 311k tokens para no arreglar nada**, once veces el coste del que sí lo resolvió por 0,09 $.

## Qué me llevé

El precio por token no predice el coste por tarea. Un modelo barato que da tres vueltas sale más caro que uno caro que acierta a la primera, y ninguna tabla de precios te dice cuál es cuál en tu código.

Desde entonces la elección de modelo en el equipo se decide por tipo de tarea, con el coste medido delante. Y toda salida de agente pasa por una verificación externa, porque cinco de seis entregaron algo con aspecto de solución.
