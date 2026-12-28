---
translationKey: claude-blocked-venezuela-new-ai-stack
title: "Me bloquearon Claude en Venezuela: cómo reconstruí mi stack agéntico desde cero"
description: "Después de 13 meses y 19.000 prompts en Claude Code, perdí el acceso de un día para otro. Así migré a Antigravity, Gemini 4, OpenCode y Herdr con datos reales."
pubDate: 2026-12-27
category: agents
tags: ["agentes", "arquitectura", "tokens", "antigravity", "opencode", "herdr"]
cover:
  src: "../../../assets/blog/me-bloquearon-claude-en-venezuela/portada.jpg"
  alt: "Migración de arquitectura agéntica desde un bloqueo regional 403 hacia Antigravity CLI, Gemini 4, OpenCode y Herdr con métricas reales de ahorro"
draft: false
featured: true
---

El 13 de noviembre de 2026 me quedé sin mi herramienta principal de trabajo en medio de una semana normal de entregas. No fue un corte de luz ni una caída de internet: la política de regiones soportadas de Anthropic excluye a Venezuela, y la restricción alcanzó a Claude Code, la API y el acceso a sus modelos desde terceros.

Llevaba más de trece meses viviendo dentro de Claude Code. Cuando revisé mi historial local para entender qué estaba perdiendo exactamente, el número me golpeó más que el bloqueo: **19.261 prompts, 2.710 sesiones y casi 600.000 mensajes** acumulados desde septiembre de 2025. No había perdido un chat con IA; había perdido el entorno completo sobre el que corría mi trabajo diario como desarrollador y tech lead.

Seis semanas después, no solo seguí entregando código a tiempo: el stack que armé para sobrevivir es más rápido, más barato, completamente auditable y ya no depende de un solo proveedor. Pero llegar hasta aquí implicó quemar una cuota de 100 dólares en 24 horas, auditar miles de registros locales y descubrir que la comodidad de Claude Code me había estado escondiendo varios vicios caros.

Esta es la cronología técnica, con datos medidos, de cómo pasé del bloqueo a operar un harness propio sobre **Google Antigravity**, **Gemini 4**, **OpenCode** y **Herdr**.

---

## Lo que tenía armado en Claude Code (y lo que no veía)

Antes del bloqueo, mi flujo ya no consistía en pegar fragmentos de código en un chat. Durante meses habíamos construido un marketplace privado de plugins que estructuraba casi todo el ciclo de desarrollo:

- **Flujo de trabajo repetible:** skills para pasar de idea a especificación (`spec-architect`), de especificación a plan con checkpoints (`plan-architect`), ejecución controlada (`plan-executor`) y diagnóstico obligatorio de causa raíz antes de tocar código en bugs (`/rca`).
- **Integración con gestión de tareas vía MCP:** lectura de criterios de aceptación, creación de paquetes padre/subtareas, validación local antes de abrir PR y reportes semanales sin salir de la terminal.
- **Revisión y seguridad automatizadas:** motores deterministas en Node.js sin dependencias externas para validar PRs en múltiples dimensiones y correr auditorías estáticas de seguridad.
- **Panel lateral y reglas por repositorio:** contexto persistente, convenciones por proyecto y decenas de skills propias.

El problema era el precio invisible de esa comodidad. En septiembre de 2026 ya había auditado mi uso interno de Claude Code y las cifras mostraban una burbuja de abundancia que yo no había corregido del todo:

- **98% de las peticiones iban a los modelos más caros** (Opus y Fable), con **57%** corriendo en esfuerzo `xhigh`.
- En la última semana completa antes del bloqueo (9 al 13 de noviembre), consumí **18.087 requests**, equivalentes a unos **1.557 dólares a precio API**.
- **Entre el 47% y el 64% de ese gasto venía de subagentes y workflows**, porque tenía forzado que todos heredaran el modelo principal en esfuerzo máximo, incluso para leer archivos o hacer búsquedas simples.
- Tenía el hábito de reciclar sesiones eternas: **262 `/resume` frente a solo 60 `/clear`**, con un contexto medio de **344.000 tokens** por conversación. Cuarenta y tres sesiones por encima de 500.000 tokens concentraban el **85,6% del gasto del hilo principal**.
- El exceso de plugins instalados había creado un fallo silencioso: con más de 200 entradas cargadas entre propias y de terceros, **24 de mis 51 skills propias habían quedado desplazadas y eran invisibles para el modelo**.

Mientras la suscripción aguantaba el ritmo, esos vicios no dolían. En cuanto me cortaron el acceso, se convirtieron en el problema central.

---

## La madrugada del 14 de noviembre: elegir salida con datos, no por hype

A las 2:47 de la madrugada del 14 de noviembre abrí una carpeta de investigación y evalué cada alternativa real disponible para un desarrollador que trabaja desde Venezuela. No buscaba una demo bonita; necesitaba paridad en CLI, soporte para plugins/skills, hooks, servidores MCP, worktrees y ejecución headless para revisiones automatizadas.

El filtro regional descartó rápido a varios candidatos fuertes:

| Alternativa evaluada | Paridad técnica | Por qué sí o por qué no (nov 2026) |
| --- | :---: | --- |
| **Google Antigravity + Gemini 4** | 8 / 10 | Única opción de primer nivel confirmada en documentación oficial para Venezuela. Soporte nativo de `SKILL.md`, plugins, hooks, MCP, worktrees y CLI headless (`agy -p`). |
| **OpenAI Codex + ChatGPT Pro** | 8,5 / 10 | Excelente paridad en terminal, pero excluido en Venezuela. Repetiría el mismo riesgo de bloqueo. |
| **Cursor + suscripción X** | 8 / 10 | Modelos terceros cobrados aparte a precio API y comunidad reportando cuotas semanales agotadas en 1 a 3 días. |
| **GitHub Copilot Max + CLI** | 9 / 10 | Máxima reutilización directa de `.claude/*`, pero basado en créditos a tarifa API y sin garantía clara de modelos frontera para Venezuela. |
| **Kimi Code / OpenCode + GLM** | 7 / 10 | Excelentes como respaldo o capa de delegación económica, pero un escalón abajo como modelo principal para arquitectura y debugging complejo. |

Para ser sinceros, aquí tuve un golpe de suerte real en el calendario. Justo en esa misma ventana, Google había lanzado su generación **Gemini 4** integrada dentro de **Antigravity** (App de escritorio y `agy` CLI). En los benchmarks de agentes de código (*Coding Agent Index* sobre *Terminal-Bench 4.1*), Antigravity con Gemini 4 ya competía a pocos puntos de Claude Code con Opus 5.5 (`55,5–59` frente a `58,2–62`), y era la única combinación frontera con disponibilidad oficial en Venezuela.

La decisión fue pragmática: **Antigravity como casa principal**, pero nunca más depender de un único proveedor ni de un único modelo.

---

## El choque de realidad: quemar 100 dólares en 24 horas

El 16 de noviembre empecé a migrar los plugins. La buena noticia fue arquitectónica: **entre el 85% y el 90% del ecosistema era portable desde el día uno**, porque toda la lógica determinista ya vivía en scripts Node.js puros, Markdown modular y servidores MCP estándar. Lo que sí hubo que reescribir fueron los contratos de `hooks.json`, los adaptadores de herramientas, la ejecución de revisores aislados y el panel lateral de telemetría.

El golpe llegó al día siguiente.

Entre el lunes 16 y el martes 17 de noviembre intenté trabajar en Antigravity con los mismos hábitos que traía de Claude Code. Resultado medido directamente en mis `transcript.jsonl` locales:

- **Lunes 16 de noviembre:** 133 sesiones (App + CLI), `41,90 millones` de tokens de entrada sin caché. En un solo día consumí el **48% de toda la cuota semanal** de Gemini.
- **Martes 17 de noviembre:** 227 sesiones, **`54,72 millones` de tokens sin caché**. **El plan de 100 dólares se agotó en 24 horas.** Tuve que subir de emergencia al plan de 200 dólares para no frenar las entregas.

En vez de culpar a la herramienta o resignarme a pagar más cada semana, hice lo único que funciona en ingeniería: abrir los logs y medir qué estaba quemando los tokens.

### Las cuatro verdades que salieron de los logs

1. **No estaba escribiendo más código; estaba pagando tiers inflados en piloto automático.** El `57%` de mis peticiones iniciales corrían en variantes `XHigh` o `Carbon High`. En benchmark empataban con el tier `High`, pero generaban **`1,8x` más tokens de salida** y tardaban el triple en responder. Además, más de 200 subprocesos de revisión y automatizaciones estaban corriendo en modelos pesados.
2. **Cambiar de modelo a mitad de conversación destruye la caché.** En los primeros días cambié de modelo dentro de la misma sesión 15 veces en una jornada (y más adelante detecté 170 rebotes en una sola semana). Un solo salto de modelo a mitad de chat me cobró **128.459 tokens sin caché en una única petición**.
3. **La caché implícita de Gemini 4 no dura una hora como en Claude Code.** Medí **5.947 pasos reales** en producción y confirmé que tanto la App como el CLI comparten *Implicit Caching* del servidor:
   - En `Gemini 4 Neon (High)`, la caché empezaba a degradarse a los **3 minutos** y caía a **0%** pasados los **5,9 minutos** de inactividad.
   - En `Gemini 4 Hydrogen (High)`, aguantaba al **100%** hasta **7,3 minutos** y cerca del **60%** entre **7 y 15 minutos**.
   - Traducido a dinero: trabajar activo en un chat largo con caché al `95%` es barato; levantarte a almorzar y mandar un prompt en una sesión fría de `240K–350K` tokens **multiplica el costo de ese turno por ~20x**.
4. **Los timeouts mal calibrados duplican el gasto.** Cuando empecé a delegar revisiones de código a un modelo externo con un timeout de `6 minutos`, `19 de cada 22` corridas morían por tiempo, quemaban `77,43 millones` de tokens en el proveedor externo y luego el sistema reintentaba la revisión completa desde cero en Gemini. Un doble gasto perfecto que además estaba oculto en las métricas por un bug de registro.

En 48 horas, solo con fijar el modelo diario en `High`, bloquear variantes ineficientes por hook y dejar de rebotar modelos dentro de la misma sesión, **la entrada sin caché en sesiones interactivas cayó un 71%** y el *cache hit rate* subió por encima del **94%**.

---

## De un plugin portado a un harness de seis piezas (351 commits en 6 semanas)

Esa primera semana dejó una regla que cambió mi forma de trabajar: **si una buena práctica depende de que el desarrollador se acuerde, va a fallar el martes a las 4 de la tarde.** Todo lo que descubrí en los logs lo convertí en código dentro de mi propia arquitectura modular de plugins para Antigravity.

En seis semanas pasé de un port de emergencia a **351 commits y 6 módulos independientes**:

1. **Core operativo (ruteo, caché y auditoría):**
   - **Matriz estricta de tiers en `PreToolUse`:** bloquea variantes prohibidas o ineficientes y obliga a que cada subagente declare su modelo según la tarea (exploración en tier medio/ligero, trabajo diario en tier alto, planificación/arquitectura en sesión corta aparte). Cuando Google lanzó **`Gemini Helium`** el 18 de diciembre como sucesor de Hydrogen —mismo precio, mejor disciplina agéntica y de código—, bastó actualizar el catálogo central de tiers para migrar todos los módulos en un día sin romper sesiones activas.
   - **Cold-Cache Shield + resumen incremental en segundo plano:** cuando una sesión supera `80K` tokens, un hook `Stop` dispara un worker desacoplado que mantiene un único resumen vivo de `2K–5K` tokens (objetivo, decisiones, alcance, bloqueos y rutas). Si regresas tras una pausa larga a una sesión pesada con caché vencida, un hook `PreInvocation` intercepta el envío **antes de llamar al modelo (0 tokens)** y te ofrece hacer un **Handoff limpio**: copia al portapapeles el resumen más el prompt que acababas de escribir para pegarlo en un chat nuevo con caché fresca.
   - **Auditoría determinista semanal (`ai-usage-audit`):** un script local sin llamadas a LLM que lee los transcripts de los últimos 7 y 14 días, calcula gasto equivalente, *cache hit rate*, desperdicio frío, rebotes de modelo, compactaciones y emite un semáforo en 7 dimensiones con top de acciones ordenadas por ahorro estimado.
   - **Compresión y perfiles de máquina:** adopté reglas de respuesta ultra-concisa (`caveman`) para ahorrar tokens de salida sin perder precisión técnica, y un perfil `low-resource` para que máquinas con menos RAM ejecuten validaciones acotadas en lugar de saturar la CPU.
2. **Gestión de tareas vía MCP:** todo el ciclo de tareas, subtareas, vistas previas locales y reportes semanales contra el gestor de proyectos sin salir de la terminal.
3. **Revisión automatizada de PRs:** validación con revisores aislados en procesos separados (`agy -p`), matriz de veredicto 100% determinista en código, triage de PRs abiertos, captura de checks de GitHub Actions y modo incremental para no repetir trabajo en re-revisiones.
4. **Panel lateral de telemetría pasiva:** observabilidad local (`0` tokens de IA) para ver en vivo tamaño de contexto, porcentaje de caché, estado de delegados, archivos modificados y frescura de caché antes de mandar el siguiente prompt.
5. **Auditoría y escáner de seguridad:** auditorías estáticas (OWASP ASVS/MASVS) más un escáner multiagente con panel verificador independiente de 3 votantes (falso positivo por defecto) y sello SHA-256.
6. **Orquestador multi-harness y autopilots:** la capa final para coordinar múltiples harnesses y ejecutar planes completos en piloto automático.

---

## Integrar OpenCode: sacar el ruido de la cuota principal

Incluso con buena higiene de caché, seguía siendo absurdo gastar cuota de Gemini en tareas mecánicas: recorrer 40 archivos buscando patrones, resumir logs largos, filtrar duplicados o revisar tests rutinarios.

Primero probé un puente MCP local con Kimi Code CLI, pero diseñé el contrato (`agent-bridge`) desde el primer día para ser **agnóstico al proveedor**: trabajos asíncronos en paralelo (`start_job` / `get_job`), aislamiento en git worktrees, salida estructurada en un contrato JSON estándar y cero credenciales dentro del repositorio.

Ese diseño me permitió conectar **OpenCode Go (`$10/mes`)** sin reescribir mis flujos, dividiendo la carga en niveles claros:

- **Tier `light` (`GLM-5.3-Flash` en esfuerzo `max`):** exploración de repositorios, lectura de documentos extensos y detección de código duplicado. En telemetría real alcanzó **94% de éxito, 0 timeouts y mediana de 66 segundos**. Además, fijarlo como `small_model` eliminó las llamadas fantasma `403` que generaba el título automático de sesiones.
- **Tier `medium` y respaldo (`DeepSeek V4.1 Flash` en esfuerzo `max`):** mi caballo de batalla para lecturas pesadas, resúmenes de sesión y validaciones acotadas. En una ventana de 14 días procesó **1.400 millones de tokens con `94,4%` de cache hit consumiendo apenas el `25%` de una cuota de 10 dólares**.

---

## El salto a `agy` CLI y el orquestador sobre Herdr

Hasta principios de diciembre todavía trabajaba mayoritariamente en Antigravity App (el cliente de escritorio). El 10 de diciembre hice una auditoría técnica comparando la App contra el CLI (`agy`) y la diferencia fue contundente:

- **Memoria y estabilidad en Windows:** la App (Electron/Chromium) consumía entre `1,2 GB` y `3,5 GB` de RAM con múltiples agentes; `agy` es un binario Go que ronda los `80–250 MB` activo y `0%` de CPU en reposo.
- **Observabilidad real:** el CLI expone `/context`, `/usage` y una `statusLine` en JSON que alimenta mi telemetría en tiempo real, además de ejecutar comandos rápidos de shell (`!cmd`) sin consumir turno del modelo.
- **Ejecución headless:** `agy -p` con salida JSON estructurada es lo que permite correr revisores y escáneres de seguridad en procesos verdaderamente aislados.

El cambio fue radical. El **1 de diciembre**, el **75,4%** de mi consumo ocurría en la App y prácticamente **0%** en el CLI. Para el **22 de diciembre**, el **99,9%** corría entre **`agy` CLI (`52,9%`) y subprocesos headless (`47,0%`)**, dejando la App (`0,1%`) solo para revisar diffs visuales largos o PDFs.

Pero trabajar con múltiples agentes en terminal tiene un problema clásico: las pestañas se vuelven inmanejables y cuando se cierra una ventana pierdes los procesos. Ahí entró **Herdr** (`herdr-app` + `hc`).

`hc` (`herdr-core`) corre terminales persistentes como un daemon controlable desde línea de comandos (`hc run`, `hc ls`, `hc read`, `hc send`, `hc wait`). Eso me permitió construir dos piezas que cerraron el círculo:

1. **El panel lateral convertido en mod nativo GPUI:** en vez de depender de una ventana de navegador o de Electron, porté el panel de telemetría a un mod nativo en el dock derecho de Herdr, con toggle instantáneo desde la terminal sin gastar tokens y espacios separados para trabajo y proyectos personales.
2. **Orquestación multi-harness y Autopilots:**

![Arquitectura del stack agéntico: Herdr, Decision Router, Gemini 4, OpenCode y subagentes](../../../assets/blog/me-bloquearon-claude-en-venezuela/arquitectura-stack-agentico.jpg)

Hoy puedo lanzar `/plan-autopilot-herdr` sobre un plan ya aprobado y el sistema opera como una cadena disciplinada:

- El **Agente Principal (Director)** mantiene su contexto limpio, lanza un **Subagente Implementador** en un terminal persistente `hc` con `Gemini Helium (High)`, lo compacta bajo `120K` tokens tras cada entrega y audita el cumplimiento contra `spec.md` y `plan.md`.
- Un **Subagente Reviewer** independiente valida el código en su propio terminal y devuelve defectos reales al implementador con un tope estricto de 3 rondas para evitar bucles infinitos.
- Un **lease acotado por corrida** desactiva las pausas interactivas del Cold-Cache Shield solo para los terminales de ese autopilot sin tocar mi configuración global, y si el Director llega a `180K` tokens se auto-compacta sin detener el trabajo.
- **Regla de acero:** nunca hay *fallback silencioso* entre harnesses ni auto-merge sin autorización explícita. Si un proveedor falla por cuota, red o autenticación, el sistema frena, muestra el diagnóstico exacto y yo decido.

---

## Antes y después: lo que dicen las métricas (1 dic vs 22 dic)

La mejor prueba de que esto no es percepción está en comparar dos reportes consecutivos de mi auditoría determinista semanal (`ai-usage-audit`), ya operando en Antigravity, entre el inicio y el cierre de diciembre:

| Métrica semanal (7 días) | 1 de diciembre de 2026 | 22 de diciembre de 2026 | Cambio |
| --- | :---: | :---: | :---: |
| **Cache hit rate global** | `87,6%` | `90,8%` | `+3,2 pts` |
| **Desperdicio por caché fría** | `18,8%` (`$117,36`) | `12,6%` (`$97,17`) | `-6,2 pts` |
| **Rebotes de modelo dentro de sesión** | `170` en `39` sesiones | `5` en `4` sesiones | **`-97%`** |
| **Tasa de éxito delegación externa** | `81,8%` (`292` jobs) | `88,8%` (`448` jobs) | `+7,0 pts` |
| **Timeouts en delegación externa** | `13,4%` | `5,4%` | `-8,0 pts` |
| **Tokens ahorrados vía delegación** | `2,35M` / semana | `8,59M` / semana | **`3,6x`** |
| **Superficie de trabajo** | `75,4%` App · `0%` CLI | `52,9%` CLI · `47,0%` headless · `0,1%` App | Migración total |

Todavía hay margen de mejora —el propio reporte del 22 de diciembre me señaló que en algunas sesiones encadené demasiados `/compact` seguidos (hasta 6 en un mismo hilo) cuando lo sano es hacer un Handoff limpio a partir del tercero—. Pero esa es precisamente la diferencia con mi etapa anterior: **ahora tengo un tablero que me señala la fuga exacta antes de que me reviente la cuota.**

---

## Playbook copiable: disciplina de tokens y agentes (sin importar qué CLI uses)

Si trabajas con agentes de código a diario —uses Antigravity, OpenCode, Codex o cualquier otro harness—, estas son las reglas concretas que hoy aplico y que puedes copiar directo a tu `AGENTS.md` o a tu flujo personal:

### 1. Matriz de selección de modelo por tipo de tarea

```text
Explorar código, leer docs largos, filtrar logs o tests   -> Modelo ligero/económico (delegado o tier Medium)
Implementación diaria, fixes, tests y PR reviews          -> Modelo diario balanceado en esfuerzo High
Specs, planes complejos, RCA ambiguo o seguridad          -> Modelo frontera en sesión corta de un solo tiro
```

### 2. Cinco reglas no negociables de higiene de contexto y caché

1. **Nunca cambies de modelo a mitad de una sesión cargada.** Si terminaste de planificar con el modelo pesado, guarda el plan en disco (`plans/<feature>/plan.md`) y abre una sesión nueva para implementar con el modelo diario.
2. **Respeta la ventana real de caché de tu proveedor.** Si te levantas más de 5 minutos y tu sesión ya pasa de `140K–150K` tokens, no mandes un prompt más ahí: genera un resumen de `2K–5K` tokens y abre conversación limpia.
3. **Limita las compactaciones por hilo.** Un `/compact` salva contexto; encadenar cuatro o seis degrada la señal y encarece el ciclo. Al tercer `/compact`, haz relevo limpio (*Handoff*).
4. **Saca las lecturas masivas del hilo principal.** Leer 20 archivos o un log de 3.000 líneas dentro de tu sesión principal contamina todos los turnos siguientes. Delega la lectura y pide solo un resumen con `archivo:línea`.
5. **Mide antes de optimizar.** Revisa tus transcripts una vez a la semana (tamaño de contexto, *cache hit rate*, timeouts y rebotes de modelo). Casi siempre el 70% del desperdicio viene de dos hábitos que ni sabías que tenías.

### 3. Regla de oro de arquitectura

> **Tu lógica de ingeniería (validadores, scripts, contratos, reglas y criterios de aceptación) nunca debe vivir encerrada en el formato propietario de un solo proveedor.**

Si tus scripts deterministas corren en Node/Python estándar, tus reglas viven en Markdown limpio dentro del repo y tus integraciones hablan MCP, cambiar de modelo o de cliente deja de ser una catástrofe y pasa a ser un fin de semana de adaptadores.

---

## Lo que me dejó el bloqueo

Si alguien me hubiera preguntado el 12 de noviembre si quería dejar Claude Code, habría dicho que no. Estaba cómodo, conocía cada atajo y el flujo funcionaba.

Perder el acceso desde Venezuela me obligó a desarmar todo lo que daba por sentado. Me quitó la ilusión de que los tokens son infinitos, me obligó a medir la caché real en vez de asumirla, me empujó a separar planificación de ejecución, a combinar Gemini 4 con OpenCode según la tarea y a construir un orquestador sobre Herdr que hoy trabaja con una disciplina que nunca tuve antes.

El modelo de moda va a cambiar otra vez en tres meses. Lo que ya no me pueden quitar con un bloqueo regional es el criterio ni el harness que construí alrededor.
