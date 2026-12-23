import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Desert Ledger — Santal 33-inspired, 30g bottle at 20%
Concentrate 6.00g + perfumer's ethanol 24.00g = 30.00g.
Top: cardamom EO 0.24g; black pepper EO 0.06g.
Heart: iris butter 0.30g; violet leaf absolute 0.06g; cypriol (papyrus) EO 0.30g.
Base: Australian sandalwood EO 1.80g; Atlas cedarwood EO 1.20g; Iso E Super 1.20g; ambrette seed absolute 0.30g; ambroxan 0.48g; rectified birch tar 0.06g.
Check: top 0.30 + heart 0.66 + base 5.04 = 6.00g concentrate.
Method: weigh base, heart, then top (0.01g scale) into a glass vial; warm in hand to loosen iris/ambrette. Add ethanol, shake 1 min, macerate dark 14 days, shaking daily in week 1. Rest 48h, filter if cloudy, bottle, label date/20%.
Wear: dry cardamom/violet over creamy sandalwood, cedar smoke, soft leather.
Safety: patch-test one spray on inner elbow, wait 24h; stop if red/itchy. Keep off broken skin/eyes, away from flame; check IFRA/allergen limits before scaling — birch tar/violet leaf are potent traces.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
mkdirSync(outDir, { recursive: true });
try { chmodSync(outDir, 0o755); } catch {}
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, entry, "utf8");
chmodSync(outFile, 0o644);
