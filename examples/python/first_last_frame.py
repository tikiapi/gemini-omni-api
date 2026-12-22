"""First and last frame: two photos, the model films the way between them."""

from tikiapi import make

make(
    "first_last_frame",
    model="gemini-omni-1.2-flash",
    prompt="The day passes over the beach bar in one locked shot: the sun crosses the sky, the shutter opens, the lights and torches come on, night falls. Waves all the way through, then music and voices",
    images=[
        "https://raw.githubusercontent.com/tikiapi/gemini-omni-api/main/assets/inputs/beach-bar-sunrise.jpg",
        "https://raw.githubusercontent.com/tikiapi/gemini-omni-api/main/assets/inputs/beach-bar-night.jpg",
    ],
    image_mode="first_last_frame",
    duration=8,
    aspect_ratio="16:9",
    resolution="720p",
)
