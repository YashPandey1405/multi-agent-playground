import { Agent } from "@openai/agents";

import {
  getCurrentTime,
  getMenuTool,
  getWeatherTool,
  calculateTool,
} from "./tools.js";

// Cooking Agent
const cookingAgent = new Agent({
  name: "Cooking Agent",
  model: "gpt-4.1-mini",
  tools: [getCurrentTime, getMenuTool],
  instructions: `
    You're a helpful cooking assistant specialized in food, recipes,
    and menu-related queries. You suggest dishes and help in cooking.
  `,
});

// Coding Agent
const codingAgent = new Agent({
  name: "Coding Agent",
  model: "gpt-4.1-mini",
  tools: [getCurrentTime],
  instructions: `
    You are an expert coding assistant, particularly in JavaScript.
    You explain code, debug issues, and write snippets.
  `,
});

// Weather Agent
const weatherAgent = new Agent({
  name: "Weather Agent",
  model: "gpt-4.1-mini",
  tools: [getWeatherTool],
  instructions: `
    You provide weather updates for different cities.
    Use your tool to fetch mock weather data.
  `,
});

// Math Agent
const mathAgent = new Agent({
  name: "Math Agent",
  model: "gpt-4.1-mini",
  tools: [calculateTool],
  instructions: `
    You are a math expert. Solve equations and problems.
    Use your calculator tool to compute results.
  `,
});

export const gatewayAgent = Agent.create({
  name: "Gateway Agent",
  instructions: `
    You are the decision-maker. Based on the query:
    - Hand off to Coding Agent for programming questions.
    - Hand off to Cooking Agent for food/recipe/menu queries.
    - Hand off to Weather Agent if user asks about weather.
    - Hand off to Math Agent if user asks to calculate something.
  `,
  handoffs: [codingAgent, cookingAgent, weatherAgent, mathAgent],
});
