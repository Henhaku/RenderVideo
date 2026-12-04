import React from 'react';
import {continueRender, delayRender, interpolate, staticFile, useCurrentFrame} from 'remotion';

// Font dimuat dari public/fonts (tanpa internet saat render)
const loadLocal = (family: string, file: string, weight: string, style: 'normal' | 'italic') => {
	const handle = delayRender(`font ${family} ${weight} ${style}`);
	new FontFace(family, `url(${staticFile(`fonts/${file}`)})`, {weight, style})
		.load()
		.then((ff) => {
			document.fonts.add(ff);
			continueRender(handle);
		})
		.catch((e) => {
			console.error(e);
			continueRender(handle);
		});
};

export const sans = "'Plus Jakarta Sans', sans-serif";
export const serif = "'Cormorant Garamond', serif";
loadLocal('Plus Jakarta Sans', 'plus-jakarta-sans-latin-500-normal.woff2', '500', 'normal');
loadLocal('Plus Jakarta Sans', 'plus-jakarta-sans-latin-700-normal.woff2', '700', 'normal');
loadLocal('Cormorant Garamond', 'cormorant-garamond-latin-600-normal.woff2', '600', 'normal');
loadLocal('Cormorant Garamond', 'cormorant-garamond-latin-700-normal.woff2', '700', 'normal');
loadLocal('Cormorant Garamond', 'cormorant-garamond-latin-500-italic.woff2', '500', 'italic');
loadLocal('Cormorant Garamond', 'cormorant-garamond-latin-600-italic.woff2', '600', 'italic');

export const clamp = {
	extrapolateLeft: 'clamp',
	extrapolateRight: 'clamp',
} as const;

export const L = (a: number, b: number, t: number) => a + (b - a) * t;

/* ---------- Brand ---------- */
export const Brand: React.FC<{color?: string}> = ({color = '#f5d98b'}) => (
	<div
		style={{
			position: 'absolute',
			top: 110,
			left: 0,
			right: 0,
			textAlign: 'center',
			fontFamily: sans,
			fontWeight: 700,
			fontSize: 36,
			letterSpacing: 14,
			color,
			opacity: 0.85,
		}}
	>
		NUSAFLIX
	</div>
);

/* ---------- Captions (teks narasi / VO) ---------- */
export type Line = {from: number; to: number; text: string};

export const Captions: React.FC<{lines: Line[]}> = ({lines}) => {
	const frame = useCurrentFrame();
	const active = lines.find((l) => frame >= l.from && frame < l.to);
	if (!active) return null;
	return (
		<div
			style={{
				position: 'absolute',
				left: 90,
				right: 90,
				bottom: 230,
				textAlign: 'center',
				fontFamily: sans,
				fontWeight: 700,
				fontSize: 52,
				lineHeight: 1.3,
				color: '#ffffff',
				textShadow: '0 4px 24px rgba(0,0,0,0.75)',
				opacity: interpolate(
					frame,
					[active.from, active.from + 8, active.to - 8, active.to],
					[0, 1, 1, 0],
					clamp,
				),
				translate: `0px ${interpolate(
					frame,
					[active.from, active.from + 12],
					[24, 0],
					clamp,
				)}px`,
			}}
		>
			{active.text}
		</div>
	);
};

/* ---------- Laptop ---------- */
export const Laptop: React.FC<{
	open: number;
	glow?: string;
	children?: React.ReactNode;
}> = ({open, glow = '#9ec5ff', children}) => (
	<div style={{position: 'relative', width: 760, height: 520}}>
		<div
			style={{
				position: 'absolute',
				left: 60,
				right: 60,
				bottom: 40,
				height: 440,
				transformOrigin: '50% 100%',
				scale: `1 ${Math.max(open, 0.03)}`,
				background: '#0d1117',
				border: '14px solid #2a2f3a',
				borderRadius: 22,
				boxShadow: `0 0 ${120 * open}px ${glow}66`,
				overflow: 'hidden',
			}}
		>
			{children}
		</div>
		<div
			style={{
				position: 'absolute',
				left: 0,
				right: 0,
				bottom: 0,
				height: 40,
				borderRadius: '0 0 44px 44px',
				background: 'linear-gradient(#b3b9c6, #6b7280)',
			}}
		/>
	</div>
);

/* ---------- Tokoh (siluet ilustrasi, 600x1000) ---------- */
export const Figure: React.FC<{
	jacket?: number; // 1 = pakai jas, 0 = lepas
	armsOut?: number; // 0 = turun, 1 = merentang
	smile?: number; // -1 sedih ... 1 senyum
	tieDrop?: number; // 0 rapi, 1 longgar
	tired?: number; // kantung mata
	walk?: number; // -1..1 ayunan kaki
	blink?: number; // 1 = mata terbuka, ~0 = berkedip
	tilt?: number; // derajat miring kepala
	flat?: string; // warna tunggal untuk siluet
}> = ({
	jacket = 1,
	armsOut = 0,
	smile = -0.6,
	tieDrop = 0,
	tired = 1,
	walk = 0,
	blink = 1,
	tilt = 0,
	flat,
}) => {
	const skin = flat ?? '#d8a279';
	const shirt = flat ?? '#efe9dd';
	const coat = flat ?? '#1d2535';
	const tie = flat ?? '#8e1f33';
	const hair = flat ?? '#15110f';
	const pants = flat ?? '#1b2231';

	const lx = L(150, 20, armsOut);
	const ly = L(600, 310, armsOut);
	const rx = 600 - lx;
	const ex = L(120, 80, armsOut);
	const ey = L(450, 340, armsOut);
	const torso = 'M170 280 Q300 245 430 280 L405 720 L195 720 Z';

	return (
		<svg viewBox="0 0 600 1000" width="100%" height="100%">
			{/* kaki */}
			<rect
				x={205}
				y={700}
				width={80}
				height={300}
				rx={20}
				fill={pants}
				transform={`rotate(${walk * 14} 245 700)`}
			/>
			<rect
				x={315}
				y={700}
				width={80}
				height={300}
				rx={20}
				fill={pants}
				transform={`rotate(${-walk * 14} 355 700)`}
			/>
			{/* lengan kemeja */}
			<path d={`M190 300 Q ${ex} ${ey} ${lx} ${ly}`} stroke={shirt} strokeWidth={50} strokeLinecap="round" fill="none" />
			<path d={`M410 300 Q ${600 - ex} ${ey} ${rx} ${ly}`} stroke={shirt} strokeWidth={50} strokeLinecap="round" fill="none" />
			<path d={torso} fill={shirt} />
			{/* jas */}
			<g opacity={flat ? 1 : jacket}>
				<path d={`M190 300 Q ${ex} ${ey} ${lx} ${ly}`} stroke={coat} strokeWidth={54} strokeLinecap="round" fill="none" />
				<path d={`M410 300 Q ${600 - ex} ${ey} ${rx} ${ly}`} stroke={coat} strokeWidth={54} strokeLinecap="round" fill="none" />
				<path d={torso} fill={coat} />
			</g>
			<polygon points="262,262 338,262 300,480" fill={shirt} />
			{/* dasi */}
			{!flat && (
				<g transform={`translate(0 ${tieDrop * 36}) rotate(${tieDrop * 9} 300 280)`}>
					<polygon points="290,268 310,268 315,292 285,292" fill={tie} />
					<polygon points="286,292 314,292 326,440 300,472 274,440" fill={tie} />
				</g>
			)}
			{/* kepala */}
			<rect x={275} y={215} width={50} height={64} fill={skin} />
			<g transform={`rotate(${tilt} 300 235)`}>
			<ellipse cx={300} cy={165} rx={58} ry={68} fill={skin} />
			<path d="M238 152 Q242 86 300 90 Q360 88 362 152 Q336 120 300 122 Q262 122 238 152Z" fill={hair} />
			{!flat && (
				<g>
					<ellipse cx={278} cy={172} rx={6} ry={Math.max(0.8, 6 * blink)} fill="#1b1b1b" />
					<ellipse cx={322} cy={172} rx={6} ry={Math.max(0.8, 6 * blink)} fill="#1b1b1b" />
					<path d="M264 190 Q278 197 292 190" stroke="#7a4a3a" strokeWidth={4} fill="none" opacity={0.55 * tired} />
					<path d="M308 190 Q322 197 336 190" stroke="#7a4a3a" strokeWidth={4} fill="none" opacity={0.55 * tired} />
					<path d={`M274 210 Q300 ${210 + smile * 28} 326 210`} stroke="#7a3b2e" strokeWidth={5} strokeLinecap="round" fill="none" />
				</g>
			)}
			</g>
			{/* tangan */}
			<circle cx={lx} cy={ly} r={28} fill={skin} />
			<circle cx={rx} cy={ly} r={28} fill={skin} />
		</svg>
	);
};
