// Last Words at One Percent: one line, written exactly once, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "My final 1% posted your 2019 bangs to the family chat. Grandma made it her profile pic.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
