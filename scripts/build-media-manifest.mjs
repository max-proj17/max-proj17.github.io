// Scans public/projects_img/<folder> for every project in src/content/projects.json
// and writes src/content/media-manifest.json: { "<folder>": ["/projects_img/<folder>/<file>", ...] }.
// Files are ordered by name, with numbers compared naturally (img2 before img10).
// Runs automatically before `npm run dev` and `npm run build`.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const mediaRoot = path.join(root, 'public', 'projects_img');
const projects = JSON.parse(fs.readFileSync(path.join(root, 'src', 'content', 'projects.json'), 'utf8'));
const MEDIA_EXT = /\.(jpe?g|png|gif|webp|avif|svg|mp4|webm)$/i;

const manifest = {};
let problems = 0;
for (const { title, folder } of projects) {
	const dir = path.join(mediaRoot, folder);
	if (!fs.existsSync(dir)) {
		console.warn(`[media] "${title}": folder public/projects_img/${folder} does not exist`);
		problems++;
		manifest[folder] = [];
		continue;
	}
	const files = fs
		.readdirSync(dir)
		.filter((f) => MEDIA_EXT.test(f))
		.sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));
	if (files.length === 0) {
		console.warn(`[media] "${title}": no images or videos in public/projects_img/${folder}`);
		problems++;
	}
	const skipped = fs.readdirSync(dir).filter((f) => !MEDIA_EXT.test(f) && !f.startsWith('.'));
	if (skipped.length) console.warn(`[media] "${title}": ignoring unsupported files: ${skipped.join(', ')}`);
	manifest[folder] = files.map((f) => `/projects_img/${folder}/${f}`);
}

fs.writeFileSync(path.join(root, 'src', 'content', 'media-manifest.json'), JSON.stringify(manifest, null, '\t') + '\n');
console.log(`[media] manifest written for ${projects.length} projects${problems ? ` (${problems} warning(s))` : ''}`);
