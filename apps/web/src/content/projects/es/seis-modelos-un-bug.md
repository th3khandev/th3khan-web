---
translationKey: six-models-one-bug
title: "Seis modelos contra el mismo bug"
description: "Benchmark propio: seis LLM contra una misma tarea real, con coste, tiempo y calidad de código medidos uno a uno."
problem: "Todo el mundo compara modelos con benchmarks públicos, y ninguno de esos números dice lo que un equipo necesita saber: cuánto cuesta arreglar un fallo concreto en un código que ya existe, y si el arreglo sirve."
decision: "Tomar un bug real de producción y dárselo a seis modelos en las mismas condiciones: mismo repositorio, mismo enunciado, mismo criterio de aceptación."
result: "Un modelo quemó 311k tokens y 1,01 $ sin arreglar nada: once veces el coste del único que sí lo arregló."
year: 2026
category: ai
role: "Diseño y ejecución"
status: "Publicable anonimizado"
stack: ["Node", "AI Gateway", "Medición de coste"]
article: "seis-modelos-un-bug"
featured: true
order: 1
---

## Cómo se midió

Cuatro criterios, ninguno opinable salvo el último:

- Coste real de tokens por ejecución, leído del gateway y no estimado.
- Tiempo de pared hasta el diff final.
- ¿El fallo desaparece? Sí o no, sin matices.
- Revisión humana de la calidad del diff.

## Resultados

| Modelo | Resultado | Coste | Tiempo | Calidad del código |
| --- | --- | --- | --- | --- |
| Kimi K2.5 | único correcto | 0,09 $ | 4 m 31 s | Buena, con duplicación |
| Sonnet 4.6 | parcial | plano | 1 m 06 s | Excelente, idiomático |
| Qwen 3.6 Plus | parcial | 0,19 $ | 21 s | Muy buena, defensiva |
| MiniMax M2.7 | parcial | 0,15 $ | 7 m 47 s | En el archivo equivocado |
| Gemma 4 31B IT | parcial | 0,05 $ | 57 s | Aceptable |
| Gemini 3.1 Flash Lite | fix fantasma | 1,01 $ | 2 m 48 s | Mala, sin impacto |

## Qué cambió después

El modelo más caro no es el mejor y el más rápido tampoco. Desde este benchmark, la elección de modelo en el equipo se decide por tipo de tarea y con el coste delante, no por reputación.

También dejó claro por qué hace falta una verificación externa: cinco de seis entregaron algo con aspecto de solución.
