import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One Packet, One Genius Upgrade — the single best real-world upgrade for a
// packet of instant noodles: pan-fry the boiled noodles into a crisp golden
// cake, then pour the steaming broth over it so it crackles.
const SENTENCE =
  "Pan-fry the boiled noodles 90 seconds a side into a golden cake, then pour the steaming broth over it so it crackles and the edges stay crisp while the middle turns silky.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
