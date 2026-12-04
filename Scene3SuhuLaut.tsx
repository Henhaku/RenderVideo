import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Brand, clamp, sans, serif} from '../components';
import {Camera, Grain, Particles, Vignette, pop} from '../fx';
import {FireMap, Footnote, OV, TopFade} from '../FireMap';
import {sceneInfo} from '../timing';

const {sent, frames} = sceneInfo(2);
const d = sent[0].to - sent[0].from;
const s = sent[0].from;
const MONTHS = ['MEI', 'JUN', 'JUL', 'AGU', 'SEP', 'OKT'];
const X0 = 150;
const CW = 150;

export const Scene3SuhuLaut: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const ease = Easing.inOut(Easing.cubic);
	const glow = 1 + 0.06 * Math.sin(frame / 7);
	// 2026 menembus +2 derajat di bulan Juli, 1997 dan 2015 di September
	const t26 = s + 0.35 * d;
	const tOld = s + 0.8 * d;
	const g26 = interpolate(frame, [s + 0.12 * d, t26], [0, 1], {...clamp, easing: ease});
	const gOld = interpolate(frame, [s + 0.4 * d, tOld], [0, 1], {...clamp, easing: ease});
	const x26 = X0 + CW * (0.3 + 2.2 * g26);
	const xOld = X0 + CW * (0.3 + 4.2 * gOld);
	const p26 = pop(frame, fps, t26, {damping: 7, stiffness: 200});
	const pOld = pop(frame, fps, tOld, {damping: 7, stiffness: 200});
	const pTitle = pop(frame, fps, 4, {damping: 11});

	const Row: React.FC<{y: number; label: string; x: number; color: string; done: number}> = ({y, label, x, color, done}) => (
		<g>
			<text x={X0} y={y - 20} fontFamily={sans} fontWeight={700} fontSize={40} fill="#e8eef8">{label}</text>
			<rect x={X0} y={y} width={CW * 6 - 40} height={28} rx={14} fill="rgba(255,255,255,0.12)" />
			<rect x={X0} y={y} width={Math.max(0, x - X0)} height={28} rx={14} fill={color} />
			<circle cx={x} cy={y + 14} r={24 + 6 * Math.min(1, done)} fill={color} />
			{done > 0.01 && (
				<g transform={`translate(${x} ${y - 70}) scale(${Math.min(1, done)})`}>
					<rect x={-70} y={-34} width={140} height={58} rx={29} fill={color} />
					<text x={0} y={8} textAnchor="middle" fontFamily={sans} fontWeight={700} fontSize={38} fill="#0b1220">+2°C</text>
				</g>
			)}
		</g>
	);

	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg,#0b1220,#122443 60%,#0b1220)'}}>
			<Camera from={1.0} to={1.04} shake={1.2} punch={0.04}>
				<div style={{position: 'absolute', left: 560, top: 360, width: 700, height: 700, borderRadius: '50%', transform: `scale(${glow})`, background: 'radial-gradient(circle, rgba(255,90,40,0.75), rgba(255,90,40,0.22) 42%, transparent 70%)'}} />
				<FireMap keys={[{f: 0, ...OV, s: 0.3}, {f: frames, ...OV, s: 0.33}]} yCenter={560} mode="dry" opacity={0.95} />
			</Camera>
			<Particles count={14} color="#9ec5ff" seed="k3" size={[3, 7]} opacity={[0.1, 0.25]} />
			<Vignette strength={0.55} />
			<TopFade />
			<Brand />
			<div style={{position: 'absolute', top: 210, left: 0, right: 0, textAlign: 'center', fontFamily: serif, fontWeight: 700, fontSize: 84, color: '#f5d98b', opacity: Math.min(1, pTitle * 1.5), transform: `scale(${0.85 + 0.15 * Math.min(1, pTitle)})`}}>Kapan suhu laut tembus +2°C?</div>

			<svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
				{MONTHS.map((m, i) => (
					<text key={m} x={X0 + CW * (i + 0.5)} y={870} textAnchor="middle" fontFamily={sans} fontWeight={700} fontSize={32} fill="#9fb4cc">{m}</text>
				))}
				<Row y={1030} label="2026" x={x26} color="#ff5a5f" done={p26} />
				<Row y={1230} label="2015" x={xOld} color="#ffb347" done={pOld} />
				<Row y={1430} label="1997" x={xOld} color="#ffb347" done={pOld} />
			</svg>
			<Footnote y={1610} text="Anomali suhu laut Pasifik (Nino 3.4). Sumber: NOAA, BMKG" />
			<Grain opacity={0.18} />
		</AbsoluteFill>
	);
};
