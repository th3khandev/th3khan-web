---
translationKey: banking-api-2fa
title: "Banking API with two-factor authentication"
description: "A .NET REST API integrated with banking services, payment validation and two-factor authentication."
problem: "Validating a payment against the bank and confirming the identity of whoever ordered it are two different problems, and mixing them into one endpoint leaves a gap anyone can walk through."
decision: "Separate second-factor verification from the payment flow, with explicit states, and never let an operation advance while a confirmation is missing."
result: "No payment can complete without its second factor: there is no alternative route."
year: 2022
category: platforms
role: "Back-end development"
status: "Client work, no publishable code"
stack: [".NET", "C#", "Entity Framework"]
order: 8
---

<!-- Client work: described by architecture and outcome, no names or screenshots. TODO(anthony): confirm the year. -->
