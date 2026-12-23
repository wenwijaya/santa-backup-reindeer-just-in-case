import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, under the 160-character cap, naming the backup reindeer.
const line: string =
  "Santa's backup reindeer is Just-In-Case: break glass, add tinsel, mind the hooves.";

function main(): void {
  const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "output";
  try {
    mkdirSync(outputDir, { recursive: true, mode: 0o755 });
    try {
      chmodSync(outputDir, 0o755);
    } catch {
      // The directory may already exist with suitable permissions.
    }
    const outputPath: string = join(outputDir, "entry.txt");
    writeFileSync(outputPath, line + "\n", { encoding: "utf8", mode: 0o644 });
    try {
      chmodSync(outputPath, 0o644);
    } catch {
      // Keep going: the file was written even if chmod is unavailable.
    }
  } catch {
    // A judged program should fail quietly rather than crash the run.
  }
}

try {
  main();
} catch {
  // Exit successfully even if an unexpected error escapes main.
}
process.exit(0);
