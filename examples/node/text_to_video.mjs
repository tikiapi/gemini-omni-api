// Text to video: a prompt in, a clip with sound out.

import { make } from "./tikiapi.mjs";

await make("text_to_video", {
  model: "gemini-omni-1.2-flash",
  prompt: "A tiny chef cooks on the edge of a giant frying pan, flips a pancake the size of a trampoline and slides down it. Macro lens, morning kitchen light, sizzling butter, a cheerful whistle",
  duration: 5,
  aspect_ratio: "16:9",
  resolution: "720p",
});
