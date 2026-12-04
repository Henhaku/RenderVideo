import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {Brand, clamp, sans, serif} from '../components';
import {Camera, Grain, Particles, Vignette, pop} from '../fx';
import {BIG, Card, FireMap, Footnote, OV, TopFade, num} from '../FireMap';
import {sceneInfo} from '../timing';

const {sent, frames} = sceneInfo(4);
const s0 = sent[0].from;
const d0 = sent[0].to - sent[0].from;
const s1 = sent[1].from;
const d1 = sent[1].to - sent[1].from;

export const Scene5Gambut: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const ease = Easing.out(Easing.cubic);
	const oA = interpolate(frame, [s1 - 20, s1 - 4], [1, 0], clamp);
	const oB = interpolate(frame, [s1 - 12, s1 + 4], [0, 1], clamp);
	const pC1 = pop(frame, fps, s0 + 0.15 * d0, {damping: 9, stiffness: 190});
	const pC2 = pop(frame, fps, s0 + 0.55 * d0, {damping: 9, stiffness: 190});
	const hot = Math.round(interpolate(frame, [s0 + 0.58 * d0, s0 + 0.8 * d0], [0, 1468], {...clamp, easing: ease}));
	const ha = Math.round(interpolate(frame, [s0 + 0.62 * d0, s0 + 0.85 * d0], [0, 2645], {...clamp, easing: ease}));
	const pTitle = pop(frame, fps, 4, {damping: 11});
	const ember = 0.6 + 0.4 * Math.sin(frame / 6);
	const rainP = interpolate(frame, [s1, s1 + 0.3 * d1], [0, 1], clamp);
	const pLab1 = pop(frame, fps, s1 + 0.15 * d1, {damping: 10});
	const pLab2 = pop(frame, fps, s1 + 0.55 * d1, {damping: 10});

	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg,#0b1220,#122443 60%,#0b1220)'}}>
			{/* A: peta gambut dan kartu */}
			<div style={{position: 'absolute', inset: 0, opacity: oA}}>
				<Camera from={1.0} to={1.04} shake={1.2} punch={0.04}>
					<FireMap keys={[{f: 0, ...OV, s: 0.4}, {f: 20, ...BIG, s: 0.8}, {f: frames, ...BIG, s: 0.84}]} yCenter={820} mode="peat" />
				</Camera>
				<TopFade />
				<div style={{position: 'absolute', top: 205, left: 0, right: 0, textAlign: 'center', fontFamily: serif, fontWeight: 700, fontSize: 84, color: '#f5d98b', opacity: Math.min(1, pTitle * 1.5)}}>Gambut: kunci pencegahan</div>
				<div style={{position: 'absolute', top: 1125, left: 0, right: 0, textAlign: 'center', fontFamily: sans, fontWeight: 500, fontSize: 28, color: '#9fe0d6'}}>Hijau: wilayah gambut utama (perkiraan kasar)</div>
				<Card x={50} y={1190} w={980} scale={Math.min(1, pC1)} opacity={Math.min(1, pC1 * 1.5)}>
					<div style={{display: 'flex', alignItems: 'center', gap: 24}}>
						<svg width={90} height={90} viewBox="0 0 90 90"><path d="M45 8 Q70 40 70 56 A25 25 0 0 1 20 56 Q20 40 45 8 Z" fill="#2f9d8f" /></svg>
						<div>
							<div style={{fontWeight: 700, fontSize: 40}}>Badan Restorasi Gambut</div>
							<div style={{fontWeight: 500, fontSize: 30, color: '#9fb4cc'}}>dibentuk setelah kebakaran 2015</div>
						</div>
					</div>
				</Card>
				<Card x={50} y={1380} w={980} scale={Math.min(1, pC2)} opacity={Math.min(1, pC2 * 1.5)}>
					<div style={{fontWeight: 500, fontSize: 30, color: '#ffc9a0'}}>5 November 2026, ditangani BNPB</div>
					<div style={{display: 'flex', gap: 40, marginTop: 6}}>
						<div style={{fontWeight: 700, fontSize: 60, color: '#ffb347'}}>{num(hot)} <span style={{fontSize: 30, color: '#d8e6f5'}}>titik panas</span></div>
						<div style={{fontWeight: 700, fontSize: 60, color: '#ffb347'}}>{num(ha)} <span style={{fontSize: 30, color: '#d8e6f5'}}>ha</span></div>
					</div>
				</Card>
			</div>

			{/* B: hujan turun, api tersisa di dalam tanah */}
			<div style={{position: 'absolute', inset: 0, opacity: oB}}>
				<div style={{position: 'absolute', top: 205, left: 0, right: 0, textAlign: 'center', fontFamily: serif, fontWeight: 700, fontSize: 72, color: '#f5d98b'}}>Hujan turun, api bisa bertahan</div>
				<svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
					{Array.from({length: 46}).map((_, i) => {
						const r = (k: string) => random(`g${k}${i}`);
						const x = 60 + r('x') * 960;
						const y = 520 + ((r('y') * 520 + frame * (12 + r('v') * 10)) % 520);
						return <line key={i} x1={x} y1={y} x2={x - 8} y2={y + 34} stroke="#9fd6ff" strokeWidth={4} strokeLinecap="round" opacity={0.7 * rainP} />;
					})}
					<rect x={60} y={1040} width={960} height={50} fill="#3b7d3a" />
					<rect x={60} y={1090} width={960} height={330} fill="#5a4026" />
					<rect x={60} y={1190} width={960} height={230} fill="#3a2a18" />
					<path d="M120 1330 Q300 1290 480 1335 T860 1325 T1000 1345" stroke="#ff7a30" strokeWidth={22} fill="none" strokeLinecap="round" opacity={ember} />
					<path d="M120 1330 Q300 1290 480 1335 T860 1325 T1000 1345" stroke="#ffd36b" strokeWidth={8} fill="none" strokeLinecap="round" opacity={ember} />
					{Array.from({length: 7}).map((_, i) => {
						const r = (k: string) => random(`sm${k}${i}`);
						const x = 160 + i * 130 + r('x') * 40;
						const p = ((frame * (0.6 + r('v') * 0.5) + r('o') * 120) % 120) / 120;
						const y = 1320 - p * 360;
						return <ellipse key={i} cx={x + Math.sin(p * 9 + i) * 18} cy={y} rx={22 + p * 36} ry={16 + p * 26} fill="rgba(210,210,215,0.55)" opacity={(1 - p) * 0.8 * Math.min(1, pLab2 * 2)} />;
					})}
				</svg>
				<div style={{position: 'absolute', left: 80, top: 640, fontFamily: sans, fontWeight: 700, fontSize: 44, color: '#9fd6ff', opacity: Math.min(1, pLab1), transform: `scale(${0.8 + 0.2 * Math.min(1, pLab1)})`, transformOrigin: '0 50%'}}>Hujan turun di permukaan</div>
				<div style={{position: 'absolute', left: 80, right: 80, top: 1450, textAlign: 'center', fontFamily: sans, fontWeight: 700, fontSize: 48, color: '#ffb347', opacity: Math.min(1, pLab2), transform: `scale(${0.8 + 0.2 * Math.min(1, pLab2)})`}}>Api bisa menyisakan asap di dalam tanah</div>
			</div>

			<Particles count={14} color="#bfe6ff" seed="k5" size={[3, 7]} opacity={[0.1, 0.25]} />
			<Vignette strength={0.5} />
			<Brand />
			<Footnote y={1620} text="Sumber: Si Pongi, BNPB (data per 5 November 2026)" opacity={oA} />
			<Grain opacity={0.18} />
		</AbsoluteFill>
	);
};
