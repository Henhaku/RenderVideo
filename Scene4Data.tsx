import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Brand, clamp, sans, serif} from '../components';
import {Camera, Flash, Grain, Particles, Vignette, pop} from '../fx';
import {BIG, FireMap, Footnote, OV, TopFade, num} from '../FireMap';
import {sceneInfo} from '../timing';

const {sent, frames} = sceneInfo(3);
const d = sent[0].to - sent[0].from;
const s = sent[0].from;

export const Scene4Data: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const ease = Easing.out(Easing.cubic);
	const ha = interpolate(frame, [s + 0.12 * d, s + 0.5 * d], [0, 202004], {...clamp, easing: ease});
	const pct = interpolate(frame, [s + 0.5 * d, s + 0.7 * d], [0, 69], {...clamp, easing: ease});
	const pNum = pop(frame, fps, s + 0.1 * d, {damping: 10, stiffness: 170});
	const pBadge = pop(frame, fps, s + 0.5 * d, {damping: 7, stiffness: 190});
	const b25 = interpolate(frame, [s + 0.5 * d, s + 0.62 * d], [0, 1], {...clamp, easing: ease});
	const b26 = interpolate(frame, [s + 0.58 * d, s + 0.75 * d], [0, 1], {...clamp, easing: ease});
	const pStamp = pop(frame, fps, s + 0.8 * d, {damping: 6, stiffness: 220});

	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg,#220d06,#3d170b 45%,#0e1628)'}}>
			<Camera from={1.0} to={1.04} shake={2}>
				<FireMap keys={[{f: 0, ...OV, s: 0.4}, {f: s * 0.5, ...BIG, s: 0.62}, {f: frames, ...BIG, s: 0.66}]} yCenter={640} mode="fire" hotspots={85} hotspotKey="c" />
			</Camera>
			<Particles count={24} color="#ff9a47" seed="k4" size={[3, 8]} opacity={[0.2, 0.5]} speed={[0.5, 1.5]} />
			<Vignette strength={0.55} />
			<TopFade />
			<Brand />
			<div style={{position: 'absolute', top: 210, left: 0, right: 0, textAlign: 'center', fontFamily: serif, fontWeight: 700, fontSize: 96, color: '#f5d98b'}}>Kebakaran 2026</div>

			<div style={{position: 'absolute', left: 0, right: 0, top: 1000, textAlign: 'center', opacity: Math.min(1, pNum * 1.5), transform: `scale(${0.7 + 0.3 * Math.min(1, pNum)})`}}>
				<div style={{fontFamily: sans, fontWeight: 500, fontSize: 36, color: '#ffc9a0'}}>Hektare terbakar, Januari–Juli 2026</div>
				<div style={{fontFamily: serif, fontWeight: 700, fontSize: 190, lineHeight: 1, color: '#ffb347', textShadow: '0 0 40px rgba(255,150,60,0.4)'}}>{num(ha)}</div>
			</div>

			<div style={{position: 'absolute', left: 90, right: 90, top: 1260, fontFamily: sans}}>
				<div style={{display: 'flex', alignItems: 'center', gap: 20, marginBottom: 18}}>
					<div style={{width: 230, fontWeight: 700, fontSize: 32, color: '#cfd8e6'}}>Jan–Jul 2025</div>
					<div style={{height: 46, width: 560 * (100 / 169) * b25, borderRadius: 23, background: '#8fa3bf'}} />
				</div>
				<div style={{display: 'flex', alignItems: 'center', gap: 20}}>
					<div style={{width: 230, fontWeight: 700, fontSize: 32, color: '#cfd8e6'}}>Jan–Jul 2026</div>
					<div style={{height: 46, width: 560 * b26, borderRadius: 23, background: '#ff5a5f'}} />
				</div>
			</div>
			<div style={{position: 'absolute', top: 1385, left: 0, right: 0, textAlign: 'center', opacity: Math.min(1, pBadge * 1.5), transform: `scale(${0.6 + 0.4 * Math.min(1, pBadge)})`}}>
				<div style={{display: 'inline-block', background: '#ff5a5f', color: '#fff', fontFamily: sans, fontWeight: 700, fontSize: 80, padding: '8px 44px', borderRadius: 60, boxShadow: '0 14px 40px rgba(0,0,0,0.5)'}}>+{Math.round(pct)}%</div>
			</div>
			<div style={{position: 'absolute', top: 1520, left: 0, right: 0, textAlign: 'center', transform: `scale(${Math.min(1, pStamp)}) rotate(-4deg)`, opacity: Math.min(1, pStamp * 1.5)}}>
				<div style={{display: 'inline-block', border: '5px solid #f5c46b', color: '#f5c46b', fontFamily: sans, fontWeight: 700, fontSize: 44, letterSpacing: 6, padding: '8px 28px', borderRadius: 14}}>DATA SEMENTARA</div>
			</div>
			<Footnote y={1650} text="Sumber: Si Pongi (Kementerian Kehutanan), dibanding periode yang sama 2025" />
			<Flash at={s + 0.5 * d} max={0.25} color="#ffd9b0" dur={12} />
			<Grain opacity={0.2} />
		</AbsoluteFill>
	);
};
