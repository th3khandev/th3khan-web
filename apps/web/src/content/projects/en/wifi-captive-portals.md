---
translationKey: wifi-captive-portals
title: "Captive portals for WiFi networks"
description: "A data collection platform integrated with Ubiquiti, Meraki and Fortinet, with a component-based portal builder."
problem: "Every WiFi controller brand has its own authentication flow and its own return format, so each new client meant rewriting the entire portal."
decision: "A component-based portal builder on top of an integration layer with one adapter per vendor, so the portal never needs to know which network it is running on."
result: "A new portal is assembled without touching integration code, whatever controller the client runs."
year: 2023
category: platforms
role: "Full-stack development"
status: "Client work, no publishable code"
stack: ["Vue 3", "Laravel", "Ubiquiti", "Meraki"]
order: 5
---

<!-- Client work: described by architecture and outcome, no names or screenshots. TODO(anthony): confirm the year. -->
