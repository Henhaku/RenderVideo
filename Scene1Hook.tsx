import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {Brand, sans, serif} from '../components';
import {Camera, Grain, Particles, Vignette, pop} from '../fx';
import {BIG, FireMap, OV} from '../FireMap';
import {sceneInfo} from '../timing';

const {sent, frames} = sceneInfo(0);
const d = sent[0].to - sent[0].from;

const Chip: React.FC<{x: number; label: string; delay: number; color: string}> = ({x, label, delay, color}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	if (frame < delay) return null;
	const p = pop(frame, fps, delay, {damping: 9, stiffness: 190});
	return (
		<div style={{position: 'absolute', left: x, top: 1300, width: 300, textAlign: 'center', transform: `scale(${p})`, opacity: Math.min(1, p * 1.5)}}>
			<div style={{display: 'inline-block', background: color, color: '#0b1220', fontFamily: sans, fontWeight: 700, fontSize: 56, padding: '14px 36px', borderRadius: 60, boxShadow: '0 14px 40px rgba(0,0,0,0.5)'}}>{label}</div>
		</div>
	);
};

export const Scene1Hook: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const pTitle = pop(frame, fps, 3, {damping: 10});
	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg,#2a1208,#5a2410 50%,#0e1628)'}}>
			<Camera from={1.03} to={1.09} shake={1.8} punch={0.1}>
				<FireMap keys={[{f: 0, ...OV, s: 0.4}, {f: frames, ...BIG, s: 0.62}]} yCenter={960} mode="dry" />
			</Camera>
			<Particles count={22} color="#ffb347" seed="k1" size={[3, 8]} opacity={[0.15, 0.5]} speed={[0.4, 1.2]} />
			<Vignette strength={0.6} />
			<Brand />
			<div style={{position: 'absolute', top: 200, left: 0, right: 0, textAlign: 'center', transform: `scale(${0.7 + 0.3 * pTitle})`, opacity: Math.min(1, pTitle * 1.5)}}>
				<div style={{fontFamily: serif, fontWeight: 700, fontSize: 200, lineHeight: 1, color: '#f5d98b', textShadow: '0 0 40px rgba(255,160,60,0.45)'}}>EL NINO</div>
				<div style={{fontFamily: sans, fontWeight: 500, fontSize: 46, color: '#ffe2c0', marginTop: 8}}>Kemarau panjang dalam sejarah</div>
			</div>
			<Chip x={30} label="1997–98" delay={sent[0].from + 0.45 * d} color="#ffb347" />
			<Chip x={390} label="2015" delay={sent[0].from + 0.62 * d} color="#ff8a47" />
			<Chip x={750} label="2026" delay={sent[0].from + 0.8 * d} color="#ff5a5f" />
			<Grain opacity={0.2} />
		</AbsoluteFill>
	);
};
