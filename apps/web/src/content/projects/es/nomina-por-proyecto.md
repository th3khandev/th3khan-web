---
translationKey: project-based-payroll
title: "Nómina con cálculo variable por proyecto"
description: "Tipos de empleado, tarifas por hora hombre, variables por proyecto y liquidaciones personalizadas, con GraphQL entre módulos."
problem: "Cada proyecto tenía sus propias reglas de pago y el cálculo terminaba en una hoja aparte, así que la nómina oficial y la real nunca coincidían del todo."
decision: "Modelar las variables por proyecto como datos y no como casos especiales en el código, y exponerlas por GraphQL para que cada módulo pida exactamente lo que necesita."
result: "Añadir un tipo de contrato dejó de ser un cambio de código para pasar a ser un registro más."
year: 2022
category: platforms
role: "Desarrollo full-stack"
status: "Cliente · sin código publicable"
stack: ["Laravel", "GraphQL"]
order: 9
---

<!-- Client work: described by architecture and outcome, no names or screenshots. TODO(anthony): confirm the year. -->
