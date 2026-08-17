---
translationKey: wifi-captive-portals
title: "Portales cautivos para redes WiFi"
description: "Plataforma de recolección de datos integrada con Ubiquiti, Meraki y Fortinet, con constructor de portales por componentes."
problem: "Cada marca de controlador WiFi tiene su propio flujo de autenticación y su propio formato de retorno, así que cada cliente nuevo significaba reescribir el portal entero."
decision: "Un constructor de portales por componentes sobre una capa de integración con un adaptador por fabricante, de modo que el portal no sepa en qué red está corriendo."
result: "Un portal nuevo se arma sin tocar código de integración, sea cual sea el controlador del cliente."
year: 2023
category: platforms
role: "Desarrollo full-stack"
status: "Cliente · sin código publicable"
stack: ["Vue 3", "Laravel", "Ubiquiti", "Meraki"]
order: 5
---

<!-- Client work: described by architecture and outcome, no names or screenshots. TODO(anthony): confirm the year. -->
