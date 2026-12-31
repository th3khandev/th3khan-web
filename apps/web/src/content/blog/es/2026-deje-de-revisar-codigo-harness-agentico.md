---
translationKey: 2026-stopped-reviewing-code-built-agentic-harness
title: "2026: dejé de revisar código a mano y construí mi propio harness agéntico"
description: "10.378 sesiones agénticas, 736 revisiones automatizadas y el paso de escribir código en VS Code a dirigir un harness basado en github/spec-kit con checkpoints, reviewer en 4 capas y MCP."
pubDate: 2026-12-31
category: agents
tags: ["agentes", "arquitectura", "spec-driven", "code-review", "mcp", "antigravity", "opencode"]
cover:
  src: "../../../assets/blog/2026-deje-de-revisar-codigo-harness-agentico/portada.png"
  alt: "Balance 2026 del harness agéntico de Anthony García: 10.378 sesiones, 736 revisiones automatizadas, 20,4% de falsos positivos filtrados y flujo en 5 etapas"
draft: false
featured: true
---

Hoy es 31 de diciembre de 2026 y tengo que decir algo que hace doce meses me habría parecido irresponsable: **ya no reviso el código que producen mis agentes**, salvo cuando tocamos un fix puntual en producción y necesito asegurarme de que el cambio no toque nada fuera de su radio de impacto.

Empecé este año como desarrollador. Todavía abría VS Code todos los días, revisaba diffs archivo por archivo, escribía clases, funciones y métodos a mano, incluso con autocompletado por tab, y afinaba cada prompt para **Claude Code** (mi herramienta diaria hasta el bloqueo regional de noviembre, sobre el que publiqué el postmortem técnico el 27 de diciembre). Cierro el año en otro lugar: definiendo alcance, estructurando tareas, coordinando con varios equipos y trabajando de cerca con stakeholders para llevar proyectos a producción.

Cuando revisé mis logs locales de todo el año para escribir este balance, los números explicaron la transformación mejor que cualquier opinión:

- **Claude Code (sep 2025 – nov 2026):** `19.261` prompts en `2.930` sesiones (`596.744` mensajes), escalando de `1.126` prompts en enero a un pico de `2.139` en agosto.
- **Google Antigravity (App + CLI) + OpenCode (nov – dic 2026):** `7.448` sesiones en apenas seis semanas (`6.538` en `agy` CLI y procesos headless + `910` en la App).
- **Total acumulado:** **`10.378` sesiones agénticas** y **`736` corridas de revisión automatizada** solo entre el 18 de noviembre y el 31 de diciembre.

Dejar de leer cada línea no fue un acto de fe en un chat. Fue el resultado de dos fuerzas que se cruzaron en 2026: modelos que dieron un salto brutal en ejecución sostenida y un **harness** completo construido alrededor de ellos para que el control dependa de contratos, pruebas reales y código determinista.

---

## Qué pasó en 2026: modelos cada pocas semanas y el giro en ciberseguridad

Para entender por qué cambió tan rápido la forma de desarrollar, basta mirar la cronología del año. En 2026 murió el ciclo lento de "un modelo insignia al año". Los laboratorios pasaron a entregas continuas y la IA dejó de limitarse a completar código para operar repositorios, navegadores y binarios de forma autónoma.

Pero lo que marcó realmente la agenda tecnológica de 2026 fue la **ciberseguridad**. Vulnerabilidades que llevaban años, incluso décadas, conviviendo en sistemas operativos, navegadores y librerías open-source empezaron a descubrirse a velocidad de máquina gracias (o por desgracia) a agentes IA. Unos aprovechan esa capacidad para atacar; otros trabajan a contrarreloj para cerrar brechas antes de que sean explotadas.

![Cronología 2026 de modelos de IA, ciberseguridad y mi volumen real de sesiones](../../../assets/blog/2026-deje-de-revisar-codigo-harness-agentico/01-cronologia-2026-modelos-seguridad.png)

| Mes (2026) | Hitos de modelos frontera y open-weight | Quiebre en seguridad e ingeniería |
| :--- | :--- | :--- |
| **Febrero** | Anthropic lanza [Claude Opus 4.6](https://www.anthropic.com/news/claude-opus-4-6) (5 feb); el ecosistema open-weight (`DeepSeek`, `Kimi`) empuja una caída fuerte en precios API. | Se acelera el hallazgo automatizado de bugs de alto impacto en software open-source. |
| **Abril** | Anthropic lanza `Claude Opus 4.7` (16 abr). | **7 abr:** Anthropic retiene `Claude Mythos Preview` por riesgo ofensivo tras descubrir miles de vulnerabilidades críticas y lanza [Project Glasswing](https://www.anthropic.com/glasswing) junto a AWS, Apple, Google, Microsoft, NVIDIA, CrowdStrike y Linux Foundation para parchear infraestructura crítica a escala. |
| **Mayo–Julio** | Expansión de agentes autónomos operando terminal, compiladores y navegador. | [Google Threat Intelligence](https://cloud.google.com/blog/topics/threat-intelligence) documenta más de **10.000 divulgaciones de vulnerabilidades al mes** (el doble del promedio histórico), con mayor peso de ejecución remota de código (`RCE`) y ventanas de explotación comprimidas a horas o días. |
| **Septiembre** | `GPT-6 Astra`, `Claude Opus/Sonnet 5.5` (28 sep) y `Gemini 4 Argon` (30 sep, enfocado inicialmente en defensores). | Los agentes ya ejecutan flujos largos multi-repositorio con consistencia real. |
| **Octubre–Diciembre** | [Google Gemini 4](https://ai.google.dev/gemini-api/docs/changelog) (`Carbon` 10 nov, `Hydrogen` 12 nov, `Neon` 18 nov, `Helium` 18 dic), [OpenAI](https://openai.com/news/) (`GPT-6.1 Terra`, `GPT-6.2/6.3 Astra & Cyber`), `Claude Opus/Sonnet 5.6` (21 dic) y `Qwen4`. | Modelos especializados en ciberseguridad defensiva y auditoría continua pasan al día a día; en mi flujo, noviembre marca la migración definitiva hacia **Antigravity + OpenCode**. |

La conclusión es directa: en un año en el que los agentes ya encuentran vulnerabilidades en producción a escala, soltar un agente sobre tu código sin reglas, sin tests ni auditoría independiente es una imprudencia. Pero con el harness correcto, el salto de productividad es descomunal.

---

## Por qué puedo dejar de revisar cada línea: el Harness

Cuando digo que ya no reviso el código, no significa que lance un prompt genérico y haga merge a ciegas. Significa que moví mi esfuerzo humano del **teclado** al **criterio**: describir exactamente qué se necesita, por qué, bajo qué restricciones y qué evidencia demuestra que se cumplió.

Alrededor de mis agentes corre un harness de reglas, skills y hooks que se inyecta antes de tocar un archivo. Antes de empezar, ellos ya saben:

1. **Cómo escribir el código** y qué convenciones exactas rigen cada repositorio.
2. **Reglas de proyecto no negociables** (seguridad, tipado estricto, manejo de errores, cero supresiones de warnings para "pasar en verde").
3. **Patrones de arquitectura** que deben seguir y módulos existentes que deben reutilizar antes de inventar capas nuevas.
4. **Cómo dejar los comentarios** (solo el *por qué* de decisiones no obvias, sin ruido).
5. **Cómo construir los tests**, cubriendo ramas de borde, estados vacíos y errores reales.
6. **Cómo ejecutar y validar esos tests** con evidencia en terminal.
7. **Que está prohibido volver con un *"ya terminé"* sin probarlo de punta a punta**: deben validar el comportamiento real —con `curl` en backend, navegador o `Playwright` en frontend— antes de cerrar la tarea.

---

## Mi ciclo en 5 etapas: qué tomé de `github/spec-kit` y qué construí encima

Para estructurar ese criterio me inspiré en [github/spec-kit](https://github.com/github/spec-kit) ([speckit.org](https://speckit.org/)), el toolkit open-source de GitHub (hoy con más de **157.700 estrellas**) que popularizó el **Spec-Driven Development (SDD)** para salir del *vibe coding*.

Revisando el repositorio real de `github/spec-kit`, su flujo base está muy bien pensado para empezar: se instala con `uv tool install specify-cli` (Python 3.11+ y PowerShell 7+ en Windows) y ofrece 9 comandos slash (`/speckit-constitution`, `/speckit-specify`, `/speckit-clarify`, `/speckit-plan`, `/speckit-tasks`, `/speckit-checklist`, `/speckit-analyze`, `/speckit-implement` y `/speckit-converge`, más extensiones para bugs e ideas).

Pero cuando lo llevé a proyectos reales en producción —con repositorios existentes, cambios diarios y cortes de servicio—, sentí que no terminaba de encajar con mi ritmo. En `spec-kit`, una feature estándar genera hasta **6 archivos separados** (`spec.md`, `plan.md`, `research.md`, `data-model.md`, `quickstart.md`, `contracts/`, `tasks.md`), su plantilla de tareas marca literalmente **`Tests: OPTIONAL - only if explicitly requested`**, sus checkboxes son binarios (`[ ]` / `[x]`) y el cierre (`/speckit-converge`) corre en el mismo hilo del agente.

Así que tomé lo mejor de `github/spec-kit` y construí mis propias skills encima, adaptadas a mi flujo real.

![Ciclo completo del harness agéntico con datos reales de sesiones y entrevista del agente](../../../assets/blog/2026-deje-de-revisar-codigo-harness-agentico/02-ciclo-harness-agentico.png)

### Comparativa directa: `github/spec-kit` vs mi harness propio

| Dimensión | Qué trae `github/spec-kit` (repo oficial) | Qué tomé y qué agregué en mi harness |
| :--- | :--- | :--- |
| **Filosofía y reglas** | `constitution.md` + especificación Markdown como fuente de verdad (`SDD`) + marcador `[NEEDS CLARIFICATION]`. | **Tomado tal cual como base**, moviendo las reglas a `AGENTS.md` / `.agents/rules/` portables sin depender de CLI Python/`uv`. |
| **Control de ceremonia** | Mismo pipeline multi-artefacto por feature. | **Triaje obligatorio antes de escribir nada (`Spike` / `Bounded` / `Architectural`)** con trinquete unidireccional: un cambio chico se resuelve con un diseño breve en chat; si crece a mitad de camino, escala a arquitectura, nunca baja. |
| **Especificación (`/spec`)** | `/speckit-specify` parte del prompt del usuario con escenarios Given/When/Then; `/speckit-clarify` es un paso opcional posterior. | **Recorrido obligatorio del repositorio ANTES de preguntar** (roles reales, permisos, módulos hermanos, esquema) + **entrevista activa multi-ronda** de 3–4 preguntas con opciones concretas + criterios **EARS** testeables + tabla inmutable de `Decisiones confirmadas`. |
| **Planificación (`/plan-architect`)** | Genera `plan.md`, `research.md`, `data-model.md`, `quickstart.md`, `contracts/` y `tasks.md` por separado. | **Segunda auditoría completa contra el código real** para detectar choques entre la spec y el codebase antes de bajar a archivos/firmas. Todo consolidado en un único `plans/<feature>/plan.md` junto a `spec.md`. |
| **Ejecución (`/plan-executor`)** | `/speckit-implement` con checkboxes binarios `[ ]` / `[x]` y **tests marcados como opcionales** en `tasks-template.md`. | **Sesión completamente limpia** (ahorra tokens y contexto) + **ledger transaccional de 5 estados** (`[ ]`, `[📝]`, `[✅]`, `[ℹ️]`, `[❌]`) actualizado antes y después de cada tarea individual + **tests y E2E obligatorios** + bugs colaterales aislados en `Follow-ups`. |
| **Revisión y operación** | `/speckit-converge` dentro de la misma conversación; sin integración con gestor de tareas. | **Reviewer independiente en 4 capas (`/check`)** en procesos aislados + refutador ciego + veredicto calculado por código + **MCP propio hacia el gestor de tareas** + `/plan-autopilot`. |

---

### Etapa 1: `/spec` — el agente lee el repo primero y me entrevista con preguntas reales

En mis logs de Claude Code registré **`97` invocaciones de `/spec`** y **`217` de `/plan-architect`**, y en Antigravity el patrón sigue siendo el núcleo de cada semana (`16` `/spec` y `13` `/plan-architect` en una sola semana de diciembre).

Lo que hace valioso a `/spec` no es redactar un Markdown bonito: es que **el agente inspecciona el repositorio antes de abrir la boca**. Al leer el código real, descubre módulos horizontales afectados y me hace preguntas concretas sobre bordes que yo ni recordaba.

Un ejemplo real de mi proyecto personal **`Quiniela Mundial 2026`** (sesión del 10 de noviembre de 2026). Solo pedí una vista de *"carrera de posiciones animada"* y el agente, tras leer el proyecto, me lanzó rondas de preguntas como estas:

> **Ronda 1 — Alcance y datos reales detectados en el repo:**
> - *«Hoy hay ~50 participantes pagados por torneo. ¿Quiénes aparecen como barras en la carrera?»* → `Top N + yo fijo (Recomendado)` / `Todos` / `Top N + elegir a quién seguir`
> - *«Un participante que pagó tarde no tiene puntos en los partidos anteriores. ¿Cómo aparece en la carrera?»* → `Desde el día 1 con 0 (Recomendado)` / `Desde el día que entró`
> - *«No hay fotos de participantes y la paleta tiene 3 acentos (esmeralda, oro, coral). ¿Cómo se distinguen las barras?»* → `Un color + yo y premios resaltados (Recomendado)` / `Color por participante` / `Paleta nueva`
>
> **Ronda 2 — Edge cases transversales que yo no había pedido:**
> - *«En torneos con varias competiciones (UEFA: Champions + Europa League), ¿la carrera tiene filtros como Posiciones?»* → `Solo total del torneo (Recomendado)` / `Total + filtro de competición` / `Competición y fase`
> - *«Si el usuario tiene activo "reducir movimiento" en su sistema, la vista Evolución abre en pausa y sin autoplay. ¿En qué día abre?»* → `Último día (Recomendado)` / `Primer día`

En otro proyecto personal (**`TuGimnasio`**, spec real del 12 de septiembre de 2026 para cobrar en bolívares y dólares según el método de pago), el recorrido previo del repositorio descubrió algo crítico que cambió todo el enfoque: el enum `CashLocal` ("Efectivo Bs") estaba guardando pagos en USD, había **seis rutas de escritura de dinero** dispersas y un conflicto fino entre los permisos `payments.create` y `settings.view`.

Todo eso quedó cerrado en **criterios EARS** verificables y una tabla de **Decisiones confirmadas** antes de escribir una sola línea de código:

```markdown
# Spec — Cobro en la moneda del método (extracto real de TuGimnasio)

## Criterios de aceptación (EARS)
| ID    | Patrón   | Criterio |
| :---  | :---     | :---     |
| AC-1  | Event    | Cuando se elige un método cuya moneda es VES, el sistema debe cambiar la caja de monto a VES y precargarla con el importe convertido |
| AC-4  | Unwanted | Si llega un cobro cuya moneda no es la del método elegido, el API debe rechazarlo con un código propio y un mensaje sobre el método |
| AC-7  | Event    | Cuando se edita la tasa y se guarda, el sistema debe escribir esa tasa en la fila del pago y NO modificar la configuración del gimnasio |
| AC-10 | Unwanted | Si el usuario no tiene `settings.view`, el sistema no debe mostrar chips de tasa, pero el campo de tasa debe seguir editable |

## Decisiones confirmadas (14 decisiones cerradas)
| Decisión                         | Elección                                                       |
| :---                             | :---                                                           |
| Moneda de entrada del monto      | La del método. La caja cambia de moneda al elegirlo            |
| Selector de moneda independiente | Desaparece. Manda el método                                    |
| Importe al cambiar de método     | Se reconvierte a la moneda nueva, no se limpia                 |
| Redondeo del importe precargado  | Exacto, dos decimales (ej. Bs 83.248,83), sin redondear unidad |
```

---

### Etapa 2 y 3: `/plan-architect` + `/plan-executor` — checkpoints a prueba de apagones en Venezuela

`/plan-architect` recibe `plans/<feature>/spec.md`, vuelve a iterar sobre el repositorio para certificar que nada contradice el código real y genera `plans/<feature>/plan.md` con una sección obligatoria de **Progress / Checkpoints**.

Luego abro una **sesión completamente nueva** —contexto limpio, ahorro directo de tokens— y escribo una sola línea:

```text
/plan-executor plans/cobro-en-la-moneda-del-metodo/plan.md
```

El agente lee `plan.md` como un ledger transaccional: marca `[📝]` **antes** de tocar cada tarea y `[✅]` **inmediatamente después** de verificarla (nunca en lote al final). Si se va la luz —algo muy común aquí en Venezuela—, se cae el internet o falla la API del modelo, cuando vuelven los servicios solo relanzo `/plan-executor` y el agente retoma exactamente en el punto donde quedó.

Y todavía más útil: cuando durante la ejecución aparece un conflicto real que la spec no vio, la regla obliga a frenar con `[ℹ️]` en vez de improvisar. Este es un extracto real de ese mismo plan en `TuGimnasio`:

```markdown
### Fase B3 — La tasa viaja en el cobro (extracto real)
- [✅] B3.6 Regla nueva: la moneda del pago debe ser la del método -> código de error propio
- [✅] B3.7 MembershipService.AssignAsync pasa moneda y tasa a las dos escrituras de pago
- [ℹ️] B3.9 Un pago en la moneda del gimnasio guarda tasa 1, no la del gimnasio
      -> Chocaría con MoneyPair: exchange_rate es «bolívares por dólar» y de ahí sale el
         lado contrario de un pago en USD. Guardar 1 pintaría Bs 100 para $100. Necesita decisión.
      -> Defecto adicional encontrado por dos agentes: el cobro de inscripción ignora
         moneda y tasa (PaymentService.cs:271).
```

Ese `[ℹ️]` evitó un bug silencioso en producción que la propia spec había aprobado en papel.

---

## Cómo funciona mi Reviewer: 736 corridas reales y cero auto-aprobación

Pedirle al mismo chat que programó una feature que la revise es engañarse solo: comparte el mismo historial y tiende a justificar sus propios atajos.

Por eso separé completamente ejecución de auditoría en un motor de revisión (`/check`) con **4 capas**, donde el veredicto final siempre lo calcula código determinista y nunca un LLM:

![Arquitectura del reviewer en 4 capas L0 a L3 con métricas reales de 736 corridas](../../../assets/blog/2026-deje-de-revisar-codigo-harness-agentico/03-reviewer-determinista-l0-l3.png)

1. **Capa L0 — Scripts deterministas (0 tokens de IA):** calcula el diff real contra la rama base, detecta si el cambio toca rutas críticas (`auth`, `security`, `permission`, `migration`, `payment`, `workflows`), ejecuta el gate local (`build` + `tests`), detecta lógica o componentes duplicados y corre **mutation testing ligero (`mutation-lite`)** para pillar tests superficiales que pasarían aunque se rompa la lógica.
2. **Capa L1 — Revisores paralelos en procesos aislados:** dispara agentes en subprocesos separados (`agy -p` u `OpenCode` en modo solo lectura) que **no ven mi conversación ni el historial del implementador**. Cada uno audita una sola dimensión: **criterios de aceptación**, **seguridad**, **estructura y reglas del repo**, **calidad de tests** y **duplicación**.
3. **Capa L2 — Refutador ciego (filtro anti-ruido):** cada hallazgo importante pasa a un agente independiente que asume por defecto que puede ser un falso positivo e intenta **desmentirlo leyendo el código real**.
4. **Capa L3 — Veredicto calculado en código + sello de commit:** una matriz determinista cruza L0, L1 y L2 y emite el veredicto oficial (`CUMPLE`, `CUMPLE CON OBSERVACIONES`, `REVISIÓN HUMANA` o `NO CUMPLE`) sellado contra el commit `HEAD`. El agente implementador tiene bloqueado por hook fabricar o alterar ese veredicto.

**Qué dicen los datos reales de este reviewer** (del 18 de noviembre al 31 de diciembre de 2026):

| Métrica medida (6 semanas) | Valor real | Qué demuestra |
| :--- | :---: | :--- |
| **Ejecuciones automatizadas totales** | **`736`** | `587` delegadas a OpenCode · `141` en Antigravity (`agy`) · `8` en Kimi Code (`568` medium, `146` auto, `22` low). |
| **Hallazgos importantes levantados en L1** | **`573`** | Señal real detectada por revisores aislados sin sesgo de chat. |
| **Descartados / refutados en L2** | **`117` (`20,4%`)** | **1 de cada 5 alertas importantes era ruido** y el refutador ciego la frenó antes de hacerme perder tiempo. |
| **Confirmados con evidencia en código** | **`456` (`79,6%`)** | Defectos verificados con archivo y línea antes de llegar a PR. |

---

## Cerrando el círculo: MCP de tareas y `/plan-autopilot`

Con el código ya especificado, planificado, ejecutado y auditado, me quedaba la fricción operativa diaria: actualizar estados, dejar trazabilidad y registrar horas. Para cerrarlo construí mi propio **servidor MCP** conectado a nuestro gestor de tareas. Desde la misma terminal el agente puede leer criterios de aceptación, cambiar el estado de la tarea, agregar comentarios, editar detalles y registrar las horas de desarrollo.

Y en las últimas semanas de diciembre di el paso siguiente: encadenar todo en flujos automáticos como **`/plan-autopilot`** (ejecución por plan + compactación controlada bajo `120K` tokens + revisión independiente en bucle acotado + preparación de PR) y automatizaciones de revisión de PRs donde el mismo motor determinista evalúa cada rama antes de que yo decida aprobar o devolver.

---

## Nostalgia, adaptación y lo que nos espera en 2027

No voy a negar que a veces da un poco de nostalgia no ser quien escribe cada línea ni sentir la fricción manual de armar cada archivo desde cero. Muchos crecimos disfrutando exactamente eso.

Pero nostalgia no es miedo. Sigo escuchando a desarrolladores convencidos de que la IA les va a quitar el trabajo. Al cerrar 2026 mi postura es clara: **la industria siempre vivió en evolución constante, y resistirse al cambio no protege a nadie**. La IA sigue siendo una herramienta —una herramienta brutal— que permite llevar a producción en uno o dos meses proyectos que antes consumían medio año.

Si hoy sientes que la IA te va a reemplazar, probablemente no es porque sobren ingenieros: es porque todavía la usas como un chat genérico sin darle estructura. **Construye tu harness.** Enseña a tus agentes tus reglas, tu arquitectura, tus pruebas, tu forma de escribir y hasta cómo comunicas tu trabajo.

Cuando pasas de tirar prompts sueltos a dirigir un sistema que ejecuta bajo tu propio criterio, recuperas el control por completo. Y lo mejor de todo: vuelves a sentir ese mismo *"wow, esto está brutal"* de cuando terminaste tu primer proyecto a mano, línea por línea.

Nos vemos en el 2027. ¡Feliz año!

---

## Fuentes y referencias verificadas

- GitHub Spec Kit (repositorio oficial, `157.750★`, MIT): [github.com/github/spec-kit](https://github.com/github/spec-kit) · [speckit.org](https://speckit.org/)
- Anthropic — Project Glasswing & Claude Mythos Preview (7 abr 2026): [anthropic.com/glasswing](https://www.anthropic.com/glasswing)
- Anthropic — Lanzamientos Claude 2026: [anthropic.com/news/claude-opus-4-6](https://www.anthropic.com/news/claude-opus-4-6) · [anthropic.com/news](https://www.anthropic.com/news)
- Google Gemini API — Changelog oficial Gemini 4 y Helium (2026): [ai.google.dev/gemini-api/docs/changelog](https://ai.google.dev/gemini-api/docs/changelog)
- Google Threat Intelligence Group — Reportes 2026: [cloud.google.com/blog/topics/threat-intelligence](https://cloud.google.com/blog/topics/threat-intelligence)
- OpenAI — Anuncios de modelos 2026: [openai.com/news](https://openai.com/news/)
