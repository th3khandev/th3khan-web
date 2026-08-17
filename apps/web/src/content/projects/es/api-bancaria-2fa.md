---
translationKey: banking-api-2fa
title: "API bancaria con doble factor"
description: "API REST en .NET con integración a servicios bancarios, validación de pagos y autenticación de dos factores."
problem: "Validar un pago contra el banco y confirmar la identidad de quien lo ordena son dos problemas distintos, y mezclarlos en el mismo endpoint deja un hueco por el que se cuela cualquiera."
decision: "Separar la verificación del segundo factor del flujo de pago, con estados explícitos y sin permitir que una operación avance mientras le falte una confirmación."
result: "Ninguna operación de pago puede completarse sin su segundo factor: no hay ruta alternativa."
year: 2022
category: platforms
role: "Desarrollo backend"
status: "Cliente · sin código publicable"
stack: [".NET", "C#", "Entity Framework"]
order: 8
---

<!-- Client work: described by architecture and outcome, no names or screenshots. TODO(anthony): confirm the year. -->
