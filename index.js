import "dotenv/config";
import { run } from "@openai/agents";

import { gatewayAgent } from "./utils/agent.js";

// MAIN FUNCTION For The Execution.......
async function chatWithAgent(query) {
  const result = await run(gatewayAgent, query);

  console.log("===== Query =====");
  console.log(query);

  console.log("===== Handoff To =====");
  console.log(result.lastAgent?.name || "Unknown Agent");

  console.log("===== Last Step =====");
  // Grab the very last history entry (instead of 2, to avoid undefineds)
  const lastMsg = result.history[result.history.length - 1];
  if (lastMsg?.content) {
    console.log(lastMsg.content);
  } else {
    console.log(JSON.stringify(lastMsg, null, 2));
  }

  console.log("===== Final Output =====");
  console.log(result.finalOutput);

  console.log();
}

// Test runs
chatWithAgent("I want to cook a cake, what are all the menu items");
chatWithAgent("Can you solve 45*12 for me?");
chatWithAgent("What is the weather in Delhi?");
chatWithAgent("Write a JS function to sum 2 numbers");
