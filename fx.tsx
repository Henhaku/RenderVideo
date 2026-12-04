import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {clamp, sans} from './components';
import type {Line} from './components';

export const W = 1080;
export const H = 1920;

type SpringCfg = {damping?: number; stiffness?: number; mass?: number};

/** Spring "pop" 0 -> 1 (dengan overshoot) mulai dari frame `delay`. */
export const pop = (frame: number, fps: number, delay: number, cfg: SpringCfg = {}) =>
	spring({frame: frame - delay, fps, config: {damping: 12, stiffness: 140, mass: 0.8, ...cfg}});

/* ---------- Kamera: dorong/tarik pelan + handheld + punch-in di awal ---------- */
export const Camera: React.FC<{
	children: React.ReactNode;
	from?: number;
	to?: number;
	panX?: [number, number];
	panY?: [number, number];
	rotate?: [number, number];
	shake?: number;
	punch?: number;
}> = ({children, from = 1.06, to = 1.16, panX = [0, 0], panY = [0, 0], rotate = [0, 0], shake = 3, punch = 0}) => {
	const frame = useCurrentFrame();
	const {fps, durationInFrames} = useVideoConfig();
	const t = interpolate(frame, [0, durationInFrames], [0, 1], {...clamp, easing: Easing.inOut(Easing.sin)});
	const intro = punch * (1 - spring({frame, fps, durationInFrames: 26, config: {damping: 200}}));
	const s = from + (to - from) * t + intro;
	const x = panX[0] + (panX[1] - panX[0]) * t + Math.sin(frame * 0.37) * shake + Math.sin(frame * 0.91 + 2) * shake * 0.4;
	const y = panY[0] + (panY[1] - panY[0]) * t + Math.cos(frame * 0.33) * shake + Math.cos(frame * 0.83 + 1) * shake * 0.4;
	const r = rotate[0] + (rotate[1] - rotate[0]) * t + Math.sin(frame * 0.23) * shake * 0.03;
	return (
		<AbsoluteFill style={{transform: `translate(${x}px, ${y}px) rotate(${r}deg) scale(${s})`, transformOrigin: '50% 50%'}}>
			{children}
		</AbsoluteFill>
	);
};

/* ---------- Film grain bergerak ---------- */
export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.2}) => {
	const frame = useCurrentFrame();
	const k = frame % 6;
	const ox = -Math.floor(random(`gx${k}`) * 120);
	const oy = -Math.floor(random(`gy${k}`) * 120);
	return (
		<AbsoluteFill style={{opacity: opacity * 0.3, pointerEvents: 'none', overflow: 'hidden'}}>
			<Img src={staticFile('fx/grain.png')} style={{position: 'absolute', left: ox, top: oy, width: 1200, height: 2040}} />
		</AbsoluteFill>
	);
};

export const Vignette: React.FC<{strength?: number; color?: string}> = ({strength = 0.6, color = '0,0,0'}) => (
	<AbsoluteFill style={{background: `radial-gradient(circle at 50% 50%, transparent 45%, rgba(${color},${strength}) 100%)`}} />
);

/* ---------- Partikel melayang ---------- */
export const Particles: React.FC<{
	count?: number;
	color?: string;
	seed?: string;
	size?: [number, number];
	speed?: [number, number];
	opacity?: [number, number];
	sway?: number;
	dir?: 1 | -1;
	area?: {x: number; y: number; w: number; h: number};
}> = ({count = 30, color = '#f5d98b', seed = 'p', size = [5, 12], speed = [0.4, 1.2], opacity = [0.15, 0.5], sway = 18, dir = 1, area}) => {
	const frame = useCurrentFrame();
	const a = area ?? {x: 0, y: 0, w: W, h: H};
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			{Array.from({length: count}).map((_, i) => {
				const r = (k: string) => random(`${seed}${k}${i}`);
				const sp = speed[0] + r('s') * (speed[1] - speed[0]);
				const sz = size[0] + r('z') * (size[1] - size[0]);
				const x = a.x + r('x') * a.w + Math.sin(frame / (25 + r('p') * 30) + i) * sway;
				const y = a.y + ((((r('y') * a.h - dir * frame * sp) % a.h) + a.h) % a.h);
				const tw = 0.6 + 0.4 * Math.sin(frame / (8 + r('t') * 10) + i);
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: x - sz * 0.6,
							top: y - sz * 0.6,
							width: sz * 2.2,
							height: sz * 2.2,
							borderRadius: '50%',
							background: `radial-gradient(circle, ${color} 0%, ${color} 28%, transparent 70%)`,
							opacity: (opacity[0] + r('o') * (opacity[1] - opacity[0])) * tw,
						}}
					/>
				);
			})}
		</AbsoluteFill>
	);
};

/* ---------- Flash putih/hangat ---------- */
export const Flash: React.FC<{at: number; dur?: number; max?: number; color?: string}> = ({at, dur = 14, max = 0.7, color = '#ffffff'}) => {
	const frame = useCurrentFrame();
	const o = interpolate(frame, [at, at + 2, at + dur], [0, max, 0], clamp);
	if (o < 0.002) return null;
	return <AbsoluteFill style={{background: color, opacity: o, pointerEvents: 'none'}} />;
};

/* ---------- Sinar berputar ---------- */
export const Rays: React.FC<{cx: number; cy: number; size?: number; color?: string; opacity?: number; speed?: number}> = ({
	cx,
	cy,
	size = 1300,
	color = '255,236,170',
	opacity = 0.22,
	speed = 0.25,
}) => {
	const frame = useCurrentFrame();
	const mask = 'radial-gradient(circle, black 8%, transparent 68%)';
	return (
		<div
			style={{
				position: 'absolute',
				left: cx - size / 2,
				top: cy - size / 2,
				width: size,
				height: size,
				borderRadius: '50%',
				background: `repeating-conic-gradient(rgba(${color},${opacity}) 0deg 5deg, transparent 5deg 15deg)`,
				rotate: `${frame * speed}deg`,
				WebkitMaskImage: mask,
				maskImage: mask,
				pointerEvents: 'none',
			}}
		/>
	);
};

/* ---------- Meter oksigen ---------- */
export const OxygenMeter: React.FC<{value: number; jitter?: number; visible?: number}> = ({value, jitter = 0, visible = 1}) => {
	const frame = useCurrentFrame();
	const color = value >= 60 ? '#7ee0c3' : value >= 40 ? '#f5c46b' : '#ff6b6b';
	return (
		<div
			style={{
				position: 'absolute',
				left: 160,
				right: 160,
				top: 230,
				opacity: Math.min(1, visible),
				transform: `translate(${Math.sin(frame * 2.3) * jitter}px, ${(1 - visible) * -50 + Math.cos(frame * 1.9) * jitter * 0.6}px)`,
			}}
		>
			<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontFamily: sans, color: '#cfd8ea'}}>
				<span style={{fontSize: 44, fontWeight: 500, letterSpacing: 6}}>OKSIGEN</span>
				<span style={{fontSize: 96, fontWeight: 700, color}}>{value}%</span>
			</div>
			<div style={{height: 22, borderRadius: 11, background: 'rgba(255,255,255,0.12)', overflow: 'hidden', marginTop: 8}}>
				<div style={{width: `${value}%`, height: '100%', background: color}} />
			</div>
		</div>
	);
};

/* ---------- Caption kinetik: kata muncul satu per satu saat diucapkan ---------- */
const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9+]/g, '');
const emphasisFlags = (words: string[], emph: string[]) => {
	const nw = words.map(norm);
	const flags = words.map(() => false);
	emph.forEach((p) => {
		const pw = p.split(' ').map(norm);
		for (let i = 0; i + pw.length <= nw.length; i++) {
			if (pw.every((x, k) => nw[i + k] === x)) for (let k = 0; k < pw.length; k++) flags[i + k] = true;
		}
	});
	return flags;
};

export const KineticCaptions: React.FC<{lines: Line[]; emphasis?: string[]; bottom?: number}> = ({lines, emphasis = [], bottom = 230}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const active = lines.find((l) => frame >= l.from && frame < l.to);
	if (!active) return null;
	const words = active.text.split(' ');
	const flags = emphasisFlags(words, emphasis);
	const weights = words.map((w) => w.length + 2 + (/[,.:?!…]$/.test(w) ? 3 : 0));
	const total = weights.reduce((a, b) => a + b, 0);
	const span = Math.max(20, active.to - 10 - active.from);
	let acc = 0;
	const starts = weights.map((w) => {
		const s = active.from + (span * acc) / total;
		acc += w;
		return s;
	});
	const exit = interpolate(frame, [active.to - 6, active.to], [1, 0], clamp);
	return (
		<>
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 620, background: 'linear-gradient(transparent, rgba(0,0,0,0.55))', opacity: exit}} />
			<div
				style={{
					position: 'absolute',
					left: 70,
					right: 70,
					bottom,
					display: 'flex',
					flexWrap: 'wrap',
					justifyContent: 'center',
					gap: '4px 16px',
					fontFamily: sans,
					fontWeight: 700,
					fontSize: 56,
					lineHeight: 1.18,
					textAlign: 'center',
					opacity: exit,
				}}
			>
				{words.map((w, i) => {
					const p = spring({frame: frame - starts[i], fps, config: {damping: 10, stiffness: 260, mass: 0.5}});
					const cur = frame >= starts[i] && (i === words.length - 1 || frame < starts[i + 1]);
					const hot = flags[i] || cur;
					return (
						<span
							key={i}
							style={{
								display: 'inline-block',
								transform: `translateY(${(1 - p) * 38}px) scale(${0.55 + 0.45 * p + (cur ? 0.07 : 0)})`,
								opacity: Math.min(1, p * 1.6),
								color: hot ? '#ffd36b' : '#ffffff',
								textShadow: '0 4px 22px rgba(0,0,0,0.85)',
							}}
						>
							{w}
						</span>
					);
				})}
			</div>
		</>
	);
};

/* ---------- Teks kata-per-kata (kutipan, kartu penutup) ---------- */
export const WordReveal: React.FC<{text: string; from: number; step?: number; size: number; color?: string; family: string; italic?: boolean; weight?: number}> = ({
	text,
	from,
	step = 7,
	size,
	color = '#f5d98b',
	family,
	italic = false,
	weight = 600,
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	return (
		<div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 0.28em', fontFamily: family, fontStyle: italic ? 'italic' : 'normal', fontWeight: weight, fontSize: size, lineHeight: 1.15, color}}>
			{text.split(' ').map((w, i) => {
				const p = spring({frame: frame - from - i * step, fps, config: {damping: 13, stiffness: 150, mass: 0.7}});
				return (
					<span key={i} style={{display: 'inline-block', opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 34}px) scale(${0.85 + 0.15 * p})`, textShadow: '0 0 28px rgba(255,200,100,0.35)'}}>
						{w}
					</span>
				);
			})}
		</div>
	);
};
