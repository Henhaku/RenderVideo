import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Brand, clamp, serif} from '../components';
import {Camera, Flash, Grain, Particles, Vignette, pop} from '../fx';
import {BIG, Card, FireMap, Footnote, OV, TopFade, dec, num} from '../FireMap';
import {sceneInfo} from '../timing';

const {sent, frames} = sceneInfo(1);
const d0 = sent[0].to - sent[0].from;
const d1 = sent[1].to - sent[1].from;
const s0 = sent[0].from;
const s1 = sent[1].from;

export const Scene2Kebakaran: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const ease = Easing.out(Easing.cubic);
	const in97 = frame < s1 - 6;
	const out97 = interpolate(frame, [s1 - 14, s1 - 2], [1, 0], clamp);
	const in15 = interpolate(frame, [s1 - 2, s1 + 12], [0, 1], clamp);
	const ha97 = interpolate(frame, [s0 + 0.3 * d0, s0 + 0.55 * d0], [0, 9], {...clamp, easing: ease});
	const usd = interpolate(frame, [s0 + 0.65 * d0, s0 + 0.85 * d0], [0, 4.5], {...clamp, easing: ease});
	const pA = pop(frame, fps, s0 + 0.28 * d0, {damping: 9, stiffness: 190});
	const pB = pop(frame, fps, s0 + 0.62 * d0, {damping: 9, stiffness: 190});
	const ha15 = interpolate(frame, [s1 + 0.2 * d1, s1 + 0.5 * d1], [0, 2.61], {...clamp, easing: ease});
	const rp = interpolate(frame, [s1 + 0.55 * d1, s1 + 0.85 * d1], [0, 221], {...clamp, easing: ease});
	const pC = pop(frame, fps, s1 + 0.18 * d1, {damping: 9, stiffness: 190});
	const pD = pop(frame, fps, s1 + 0.52 * d1, {damping: 9, stiffness: 190});
	const pTitle = pop(frame, fps, 4, {damping: 10});
	const pTitle2 = pop(frame, fps, s1, {damping: 10});

	return (
		<AbsoluteFill style={{background: 'linear-gradient(180deg,#220d06,#3d170b 45%,#0e1628)'}}>
			<Camera from={1.0} to={1.05} shake={2} punch={0.05}>
				<FireMap keys={[{f: 0, ...OV, s: 0.45}, {f: s0 + 20, ...BIG, s: 0.8}, {f: frames, ...BIG, s: 0.86}]} yCenter={930} mode="fire" hotspots={frame < s1 - 4 ? 70 : 28} hotspotKey={frame < s1 - 4 ? 'a' : 'b'} />
			</Camera>
			<Particles count={30} color="#ff9a47" seed="k2" size={[3, 9]} opacity={[0.2, 0.55]} speed={[0.5, 1.6]} />
			<Vignette strength={0.6} />
			<TopFade />
			<Brand />

			{/* 1997-1998 */}
			<div style={{position: 'absolute', inset: 0, opacity: out97}}>
				<div style={{position: 'absolute', top: 210, left: 0, right: 0, textAlign: 'center', fontFamily: serif, fontWeight: 700, fontSize: 150, color: '#f5d98b', transform: `scale(${0.8 + 0.2 * Math.min(1, pTitle)})`, opacity: Math.min(1, pTitle * 1.5)}}>1997–1998</div>
				{in97 || out97 > 0 ? (
					<>
						<Card x={50} y={1330} w={480} scale={Math.min(1, pA)} opacity={Math.min(1, pA * 1.5)}>
							<div style={{fontWeight: 500, fontSize: 28, color: '#ffc9a0'}}>Hektare terbakar (perkiraan)</div>
							<div style={{fontWeight: 700, fontSize: 70, color: '#ffb347'}}>&gt; {dec(ha97, 0)} juta</div>
						</Card>
						<Card x={550} y={1330} w={480} scale={Math.min(1, pB)} opacity={Math.min(1, pB * 1.5)}>
							<div style={{fontWeight: 500, fontSize: 28, color: '#ffc9a0'}}>Kerugian (Bank Dunia)</div>
							<div style={{fontWeight: 700, fontSize: 70, color: '#ffb347'}}>US${dec(usd)} M</div>
						</Card>
					</>
				) : null}
			</div>

			{/* 2015 */}
			<div style={{position: 'absolute', inset: 0, opacity: in15}}>
				<div style={{position: 'absolute', top: 210, left: 0, right: 0, textAlign: 'center', fontFamily: serif, fontWeight: 700, fontSize: 170, color: '#f5d98b', transform: `scale(${0.8 + 0.2 * Math.min(1, pTitle2)})`}}>2015</div>
				<Card x={50} y={1330} w={480} scale={Math.min(1, pC)} opacity={Math.min(1, pC * 1.5)}>
					<div style={{fontWeight: 500, fontSize: 28, color: '#ffc9a0'}}>Hektare terbakar (KLHK)</div>
					<div style={{fontWeight: 700, fontSize: 70, color: '#ff8a47'}}>{dec(ha15, 2)} juta</div>
				</Card>
				<Card x={550} y={1330} w={480} scale={Math.min(1, pD)} opacity={Math.min(1, pD * 1.5)}>
					<div style={{fontWeight: 500, fontSize: 28, color: '#ffc9a0'}}>Kerugian (Bank Dunia)</div>
					<div style={{fontWeight: 700, fontSize: 70, color: '#ff8a47'}}>Rp{num(rp)} T</div>
				</Card>
			</div>
			<Footnote y={1580} text="Sumber: BNPB, JRC/Bank Dunia/UNEP (1997–98, perkiraan bervariasi); KLHK dan Bank Dunia (2015)" />
			<Flash at={s1} max={0.3} color="#ffd9b0" dur={12} />
			<Grain opacity={0.2} />
		</AbsoluteFill>
	);
};
