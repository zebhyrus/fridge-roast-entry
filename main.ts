import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My smart fridge froze its own touchscreen, the one part that was never meant to get cold.";

// Gate check, same as the sealed scorer: 1 to 200 characters, not only
// white space, and no dash characters anywhere in the entry text.
if (LINE.length < 1 || LINE.length > 200) {
  console.error(
    `Entry is ${LINE.length} characters, must be 1 to 200. Refusing to write.`,
  );
  process.exit(1);
}
if (LINE.trim().length === 0) {
  console.error("Entry is only white space. Refusing to write.");
  process.exit(1);
}
if (/[-–—]/.test(LINE)) {
  console.error("Entry contains a dash character. Refusing to write.");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
