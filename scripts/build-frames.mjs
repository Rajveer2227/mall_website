// Builds the hero drone film from the three source clips, then cuts it into WebP frame sets.
// Usage: npm run frames   (requires ffmpeg on PATH)
//
// 1. clip1: the watermark patch (bottom-right) is smoothed with delogo, and the last
//    ~1.3s eases into a 1.38x zoom, which dives into the dome and pushes the corner out of frame.
// 2. clip2: warmed to match clip1's amber.
// 3. Joins: clip1 → clip2 is a short crossfade (the dive); clip2 → clip3 is a crossfade the
//    site covers with an amber bloom (through the glass).
// 4. Film → all 30 fps source frames, lightly sharpened → desktop 1280x720 and mobile 720x720 (centre square), WebP q74/q70.
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, readdirSync, writeFileSync } from "node:fs";

const ff = (args) => execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: "inherit" });
const fresh = (dir) => { mkdirSync(dir, { recursive: true }); for (const f of readdirSync(dir)) rmSync(`${dir}/${f}`, { force: true }); };

mkdirSync("scripts/.cache", { recursive: true });
const FILM = "scripts/.cache/film.mp4";

const D1 = 7.9333, D2 = 4.6667;
const X1 = 0.45; // clip1 → clip2 crossfade
const X2 = 0.5;  // clip2 → clip3 crossfade
const ZOOM_FROM = 6.6;

// Stage 1: stabilise each clip. The AI drone footage wobbles (clip 3 by up to ~7px a frame),
// which scroll-scrubbing turns into visible jitter. vidstab tracks the shake and smooths the
// camera path over ~1s, keeping the intended move; optzoom crops just enough to hide edges.
// Runs inside the cache dir so the .trf paths have no drive-letter colons.
const CACHE = "scripts/.cache";
const ffc = (args) => execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: "inherit", cwd: CACHE });
const PRE = {
  1: "delogo=x=1128:y=548:w=132:h=118,",
  2: "colorbalance=rs=0.04:bs=-0.06:rm=0.07:bm=-0.07:rh=0.05:bh=-0.05,eq=saturation=1.05:gamma=1.02,",
  3: "",
};
const SMOOTH = { 1: 30, 2: 30, 3: 40 };
for (const k of [1, 2, 3]) {
  const src = `../../video/clip${k}.mp4`;
  ffc(["-i", src, "-vf", `${PRE[k]}vidstabdetect=shakiness=6:accuracy=15:result=c${k}.trf`, "-f", "null", "-"]);
  ffc(["-i", src, "-vf", `${PRE[k]}vidstabtransform=input=c${k}.trf:smoothing=${SMOOTH[k]}:optzoom=1:interpol=bicubic,fps=30,format=yuv420p`,
    "-an", "-c:v", "libx264", "-crf", "8", "-preset", "slow", `s${k}.mp4`]);
}

// Stage 2: clip 1's dive zoom, rendered from a 3x supersample so the crop moves in
// third-of-a-pixel steps (whole-pixel steps shimmered), then the two crossfaded joins.
const zt = `1+0.38*pow(max(0\,(in/30-${ZOOM_FROM})/${(D1 - ZOOM_FROM).toFixed(3)})\,2)`;
const filter = [
  `[0:v]scale=3840:2160:flags=bicubic,zoompan=z='${zt}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1280x720:fps=30,settb=1/30,setsar=1,format=yuv420p[a]`,
  `[1:v]fps=30,settb=1/30,setsar=1,format=yuv420p[b]`,
  `[2:v]fps=30,settb=1/30,setsar=1,format=yuv420p[c]`,
  `[a][b]xfade=transition=fade:duration=${X1}:offset=${(D1 - X1).toFixed(3)}[ab]`,
  `[ab][c]xfade=transition=fade:duration=${X2}:offset=${(D1 + D2 - X1 - X2).toFixed(3)}[v]`,
].join(";");

ff(["-i", `${CACHE}/s1.mp4`, "-i", `${CACHE}/s2.mp4`, "-i", `${CACHE}/s3.mp4`,
  "-filter_complex", filter, "-map", "[v]", "-an", "-c:v", "libx264", "-crf", "6", "-preset", "slow", FILM]);

const FPS = 30; // every source frame: resampling 30 to 20 dropped every third frame and made motion judder
fresh("public/frames/d");
ff(["-i", FILM, "-vf", `fps=${FPS},unsharp=5:5:0.45:5:5:0`, "-c:v", "libwebp", "-quality", "74",
  "-compression_level", "6", "public/frames/d/%03d.webp"]);
fresh("public/frames/m");
ff(["-i", FILM, "-vf", `fps=${FPS},crop=720:720:(iw-720)/2:0,unsharp=5:5:0.45:5:5:0`, "-c:v", "libwebp", "-quality", "70",
  "-compression_level", "6", "public/frames/m/%03d.webp"]);

const count = readdirSync("public/frames/d").length;
// join positions (as frame indices) so the site can place the glass bloom precisely
const join1 = Math.round((D1 - X1 / 2) * FPS);
const join2 = Math.round((D1 + D2 - X1 - X2 / 2) * FPS);
writeFileSync("src/lib/film.json", JSON.stringify({ count, fps: FPS, join1, join2 }, null, 2) + "\n");

// Social preview + poster (reduced motion / no-JS)
mkdirSync("public/img", { recursive: true });
ff(["-ss", "1.2", "-i", FILM, "-frames:v", "1", "-vf", "scale=1200:-1,crop=1200:630", "-q:v", "3", "public/og.jpg"]);
ff(["-i", "public/frames/d/001.webp", "-c:v", "libwebp", "-quality", "75", "public/img/poster.webp"]);
console.log(`frames: ${count} per set · joins at ${join1}, ${join2}`);
