# 🤖 Multi Agent Playground

A modular demo of the **OpenAI Agent SDK** with multiple agents, tools, and smart handoffs. This repo showcases how to design a **multi-agent system** where a Gateway Agent routes user queries to the correct specialized agent (Cooking, Coding, Math, Weather).

---

## 🚀 Features

- **Gateway Agent** that routes queries using handoffs.
- **Domain-Specific Agents**:
  - 🍳 Cooking Agent → Recipes, menu items.
  - 💻 Coding Agent → JavaScript help.
  - ➗ Math Agent → Calculator for expressions.
  - ☀️ Weather Agent → Weather info (mock).
- **Reusable Tools** for time, menu, calculator, and weather.
- Modular codebase for clarity and scalability.
- Clean console logging (Query → Agent → Answer).

---

## 🛠️ Approach

1. **Defined Tools** → Each tool (time, menu, calculator, weather) was wrapped with `tool()` for structured parameters and async execution.
2. **Created Specialized Agents** → Each agent was given:
   - A name
   - Instructions (domain-specific personality)
   - Tools relevant to its job
3. **Gateway Agent** → A triage agent with `handoffs` to route queries to the correct agent.
4. **Execution Flow** → Queries go into `gatewayAgent → handoff → specializedAgent → tool usage → final output`.
5. **Console Optimization** → Logs kept minimal: Query, Handoff, Last Step, Final Output.

---

## 🖼️ Workflow & Output Screenshots

## 🔀 Agent Workflow

![Agent Workflow](./public/Agent-Workflow.png)

## 🍰 Cooking Query

![Cake Query](./public/Cake-Query.png)

## ➗ Math Query

![Maths Query](./public/Maths-Query.png)

## 🔢 Sum Query

![Sum Query](./public/Sum-Query.png)

## ☀️ Weather Query

![Weather Query](./public/Weather-Query.png)

---

## 🌟 Why This Matters

This repo is a **playground for multi-agent design**. It shows how:

- Agents can specialize in domains.
- Gateway routing keeps things scalable.
- Tools make agents powerful beyond raw text.

It’s a foundation to build **smarter AI assistants** with multiple skills.

---
