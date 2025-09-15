import axios from "axios";
import { z } from "zod";
import { tool } from "@openai/agents";

// Tool: Returns the current time
export const getCurrentTime = tool({
  name: "get_current_time",
  description: "This tool returns the current time",
  parameters: z.object({}),
  async execute() {
    return new Date().toString();
  },
});

// Tool: Returns static menu items
export const getMenuTool = tool({
  name: "get_menu",
  description: "Fetches and returns the menu items",
  parameters: z.object({}),
  async execute() {
    return {
      Drinks: {
        Chai: "INR 50",
        Coffee: "INR 70",
      },
      Veg: {
        DalMakhni: "INR 250",
        Paneer: "INR 400",
      },
    };
  },
});

// Tool: Mock weather report
export const getWeatherTool = tool({
  name: "get_weather",
  description: "Fetches mock weather data for a given city",
  parameters: z.object({ city: z.string() }),
  async execute({ city }) {
    const url = `https://wttr.in/${city.toLowerCase()}?format=%C+%t`;
    const { data } = await axios.get(url, { responseType: "text" });
    return `The current weather of ${city} is ${data}`;
  },
});

// Tool: Simple calculator
export const calculateTool = tool({
  name: "calculate",
  description: "Evaluates a simple math expression",
  parameters: z.object({ expression: z.string() }),
  async execute({ expression }) {
    try {
      const result = eval(expression);
      return `The result of ${expression} is ${result}`;
    } catch (e) {
      return "Invalid math expression.";
    }
  },
});
