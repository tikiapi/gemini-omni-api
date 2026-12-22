// Image to video: the video starts on your photo.

import { make } from "./tikiapi.mjs";

await make("first_frame", {
  model: "gemini-omni-1.2-flash",
  prompt: "Slow half circle around the bottle, drops run down the glass, the string lights sway in the wind, waves and a quiet ukulele",
  images: ["https://raw.githubusercontent.com/tikiapi/gemini-omni-api/main/assets/inputs/bottle-at-the-bar.jpg"],
  image_mode: "first_frame",
  duration: 5,
  aspect_ratio: "16:9",
  resolution: "720p",
});
