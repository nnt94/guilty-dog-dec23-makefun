// Grace, After the Fact
// Entry for make.fun "Caught Red-Pawed: The Guilty Dog Christmas
// Picture Contest". Writes the picture held in this repository to
// /output/entry.png. Deterministic: the same bytes on every run, and
// no network access.
//
// The readable field at build time (428 titles scanned, 23 Dec 2026,
// submissionCount 420) was crowded with one cluster repeated hundreds
// of times: it wasn't me, the cat did it, I was guarding it, crooked
// halos, gravy pawprints and framed pleas. This entry changes the
// mechanism instead of the wording. Nobody is denying anything and
// nobody is being blamed. A small dog sits up at the head of the
// Christmas table with its front paws pressed together in prayer,
// eyes lifted heavenward in perfect solemn innocence, saying grace
// over the dinner — after the fact. The turkey in front of it is
// already a picked-clean skeleton on a wrecked platter, the cranberry
// sauce is on the dog's muzzle and one paw, a drumstick bone is
// tucked behind its ear, and the candles, toppled sprouts and
// scattered crackers say the meal happened some time ago. The joke is
// the timing: the most reverent moment of the evening, performed over
// the evidence, readable at thumbnail size with no text in the frame.
// Revision pass after inspecting the generated picture: the prayer
// paws meet dead centre under the chin, the upward stare never
// wavers, the cranberry smear sits on the muzzle and the right
// foreleg, the bone really is tucked behind one ear like a pencil,
// and the skeleton's ribcage, gravy boat, sprouts and crackers fill
// the lower half between the two candles, so the comments now
// describe the picture exactly as drawn.
// The gate is a whole PNG or JPEG, at most 1 MiB and 1024x1024;
// entry.jpg is a 1024x1024 JPEG well under that limit, copied byte
// for byte.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const picture = join(here, "entry.jpg");
const destination = "/output/entry.png";

mkdirSync(dirname(destination), { recursive: true });
copyFileSync(picture, destination);
console.log("wrote", destination, "— grace, after the fact");
