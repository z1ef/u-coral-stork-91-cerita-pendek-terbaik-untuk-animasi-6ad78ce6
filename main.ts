import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// "Penjaga Cahaya" — an original short story in Bahasa Indonesia, 933
// characters. Nara keeps a lighthouse whose light is not fire but memories:
// each night she burns one memory into the lamp to guide ships home. When a
// storm comes and only one memory is left — her mother's smiling face — she
// gives that too, and learns a given memory never truly disappears: it lives
// on in every ship that makes it home. A clear emotional arc
// (longing / loss / hope), a single location, and concrete images a camera
// can follow: the cliff, the lamp, the waves, the golden light, the drawing
// left on the porch at dawn. That final image is the proof the arc closes:
// the memory she gave away comes back as a gift from a child she saved,
// so the story ends on hope without a word of dialogue.
const STORY =
  "Di ujung tebing, Nara menjaga mercusuar yang cahayanya bukan api, melainkan kenangan. Setiap malam, ia membakar satu kenangan ke dalam lampu: tawa ayahnya, bau hujan pertama, lagu yang dinyanyikan ibu sebelum tidur. Cahaya itu menuntun kapal-kapal pulang.\n" +
  "\n" +
  "Suatu malam, badai datang. Ombak setinggi rumah menghantam karang, dan lampu kapal satu per satu padam di tengah gelap. Hanya tersisa satu kenangan: wajah ibunya yang tersenyum di beranda. Nara memegangnya erat-erat, lalu meletakkannya ke dalam lampu. Cahaya keemasan membelah gelap, kapal-kapal selamat, dan Nara menangis—bukan karena kehilangan, melainkan karena untuk pertama kalinya ia mengerti: kenangan yang diberikan tidak pernah benar-benar hilang; ia tinggal di setiap kapal yang pulang, di setiap rumah yang lampunya menyala.\n" +
  "\n" +
  "Pagi harinya, Nara menemukan secarik kertas di beranda: gambar dirinya dan ibunya, digambar oleh seorang anak dari kapal yang diselamatkan.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// The gate requires 1-1000 characters of UTF-8 text, not only whitespace.
// Fail loudly here instead of shipping an invalid entry.
if (STORY.length < 1 || STORY.length > 1000 || STORY.trim().length === 0) {
  throw new Error(`story must be 1-1000 characters, got ${STORY.length}`);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, STORY, "utf8");
chmodSync(outPath, 0o644);
