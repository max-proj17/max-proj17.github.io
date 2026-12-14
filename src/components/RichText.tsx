import React from 'react';

// Renders plain text from the JSON content files, turning [label](https://url) into links.
const LINK = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;

export function RichText({ text }: { text: string }) {
	const parts: React.ReactNode[] = [];
	let last = 0;
	for (const m of Array.from(text.matchAll(LINK))) {
		const i = m.index ?? 0;
		if (i > last) parts.push(text.slice(last, i));
		parts.push(
			<a key={i} href={m[2]} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
				{m[1]}
			</a>
		);
		last = i + m[0].length;
	}
	if (last < text.length) parts.push(text.slice(last));
	return <>{parts}</>;
}

export const isVideo = (src: string) => /\.(mp4|webm)$/i.test(src);
