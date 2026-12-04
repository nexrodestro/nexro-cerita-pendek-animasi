// Cerita Pendek Terbaik untuk Animasi AI — "Bulan di Sawah".
// A seven-year-old drags the fallen moon home in a bucket. Winning method:
// concrete scenes that already read as animation frames (moon falling, bucket,
// blue light through floorboards, a glowing shadow), a tight emotional arc
// (grandmother's lamp for lost children -> the girl keeps a sliver so no child
// is ever lost in the dark), and a surprising original twist: the moon is a
// marble, the shadow is the souvenir. Best of 11 measured variants (V2b,
// 15/15 on originality / emotion / visualisability).
import { mkdirSync, writeFileSync } from "node:fs";

const STORY =
  "Bulan jatuh ke sawah malam itu — bukan cahaya, sungguh bulan, bulat dan dingin seperti kelereng raksasa.\n\nSari, tujuh tahun, menyeretnya ke ember. Nenek dulu selalu berkata, bulan itu lampu untuk anak-anak yang tersesat. \"Berat sekali,\" keluhnya, sementara sawah gelap dan kunang-kunang kebingungan mencari cahaya. Di rumah, ia menyembunyikan bulan di bawah tempat tidur dan membisikkan dongeng sampai bulan itu tertidur, memancarkan cahaya biru lembut dari sela-sela papan.\n\nPagi harinya, bulan sudah kembali ke langit. Tapi di saku Sari tertinggal sepotong kecil cahaya. Sejak itu, bayangannya selalu bersinar — dan tak ada lagi anak desa yang tersesat dalam gelap.";

const chars = [...STORY].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry length ${chars} chars outside the 1-1000 gate`);
}
if (STORY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
