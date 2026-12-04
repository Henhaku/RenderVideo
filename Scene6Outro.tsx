import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Brand, clamp, sans, serif} from '../components';
import {Camera, Flash, Grain, Particles, Vignette, WordReveal, pop} from '../fx';
import {BIG, FireMap} from '../FireMap';
import {sceneInfo} from '../timing';

const {sent, frames} = sceneInfo(5);
const s0 = sent[0].from;
const s1 = sent[1].from;
const d1 = sent[1].to - sent[1].from;

export const Scene6Outro: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const qOut = interpolate(frame, [s1 - 14, s1 + 2], [1, 0], clamp);
	const pBubble = pop(frame, fps, s0 + 40, {damping: 8, stiffness: 180});
	const bounce = Math.abs(Math.sin(frame / 8)) * 14;
	const pCard = pop(frame, fps, s1, {damping: 9, stiffness: 150});
	const pBrand = pop(frame, fps, s1 + 8, {damping: 12});
	const tFollow = s1 + 0.62 * d1;
	const followed = frame >= tFollow;
	const pBtn = pop(frame, fps, s1 + 0.25 * d1, {damping: 9, stiffness: 170});
	const pTap = pop(frame, fps, tFollow, {damping: 6, stiffness: 220});
	const bell = followed ? Math.sin((frame - tFollow) / 2.2) * 18 * Math.max(0, 1 - (frame - tFollow) / 45) : 0;
	const arrow = Math.abs(Math.sin(frame / 7)) * 16;

	return (
		<AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #14264a 0%, #070b16 70%)'}}>
			<Camera from={1.02} to={1.08} shake={1.2} punch={0.05}>
				<FireMap keys={[{f: 0, ...BIG, s: 0.6}, {f: frames, ...BIG, s: 0.66}]} yCenter={1000} mode="rain" opacity={0.2} />
			</Camera>
			<Particles count={30} color="#f5d98b" seed="k6" size={[5, 16]} opacity={[0.1, 0.35]} speed={[0.3, 1.0]} sway={26} />
			<Vignette strength={0.65} />
			<Brand />

			<div style={{position: 'absolute', left: 70, right: 70, top: 520, textAlign: 'center', opacity: qOut}}>
				<WordReveal text="Apa pelajaran terpenting dari kemarau besar itu?" from={s0 + 4} step={7} size={104} family={serif} weight={700} />
				<div style={{marginTop: 50, opacity: Math.min(1, pBubble), transform: `scale(${0.8 + 0.2 * Math.min(1, pBubble)})`}}>
					<svg width={110} height={110} viewBox="0 0 96 96" style={{display: 'block', margin: '0 auto', transform: `translateY(${-bounce}px)`}}>
						<path d="M12 18 Q12 10 20 10 H76 Q84 10 84 18 V58 Q84 66 76 66 H44 L24 84 V66 H20 Q12 66 12 58 Z" fill="#f5d98b" />
						<circle cx={34} cy={38} r={5} fill="#0b1220" />
						<circle cx={48} cy={38} r={5} fill="#0b1220" />
						<circle cx={62} cy={38} r={5} fill="#0b1220" />
					</svg>
					<div style={{fontFamily: sans, fontWeight: 500, fontSize: 50, color: '#d8e6f5', marginTop: 16}}>Tulis di kolom komentar</div>
				</div>
			</div>

			{frame >= s1 - 2 && (
				<div style={{position: 'absolute', left: 60, right: 60, top: 520, textAlign: 'center'}}>
					<div style={{opacity: Math.min(1, pBrand), transform: `scale(${0.6 + 0.4 * Math.min(1, pCard)})`}}>
						<div style={{fontFamily: serif, fontWeight: 700, fontSize: 150, color: '#f5d98b', textShadow: '0 0 40px rgba(255,200,100,0.4)', lineHeight: 1}}>NUSAFLIX</div>
						<div style={{fontFamily: sans, fontWeight: 500, fontSize: 46, color: '#d8e6f5', marginTop: 20}}>Ikuti untuk info menarik lainnya</div>
					</div>
					<div style={{position: 'relative', marginTop: 90, display: 'inline-flex', alignItems: 'center', gap: 28, opacity: Math.min(1, pBtn * 1.5), transform: `scale(${0.7 + 0.3 * Math.min(1, pBtn)})`}}>
						<div style={{background: followed ? '#e8eef8' : '#2f8fe1', color: followed ? '#14264a' : '#fff', fontFamily: sans, fontWeight: 700, fontSize: 64, padding: '26px 64px', borderRadius: 80, boxShadow: '0 16px 44px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', gap: 18, transform: followed ? `scale(${1 + 0.08 * Math.max(0, 1 - pTap)})` : 'none'}}>
							{followed && (
								<svg width={56} height={56} viewBox="0 0 56 56"><path d="M12 29 L24 41 L45 16" stroke="#2f8fe1" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>
							)}
							{followed ? 'Mengikuti' : 'Ikuti'}
						</div>
						<svg width={90} height={90} viewBox="0 0 90 90" style={{transform: `rotate(${bell}deg)`, transformOrigin: '45px 12px'}}>
							<path d="M45 10 Q22 14 22 44 V58 L14 68 H76 L68 58 V44 Q68 14 45 10 Z" fill={followed ? '#f5d98b' : '#6b7a92'} />
							<circle cx={45} cy={76} r={9} fill={followed ? '#f5d98b' : '#6b7a92'} />
						</svg>
					</div>
					{!followed && (
						<svg width={90} height={90} viewBox="0 0 90 90" style={{display: 'block', margin: '30px auto 0', transform: `translateY(${-arrow}px)`}}>
							<path d="M45 80 V20 M20 44 L45 18 L70 44" stroke="#f5d98b" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" fill="none" />
						</svg>
					)}
				</div>
			)}
			<Flash at={tFollow} max={0.3} color="#ffffff" dur={10} />
			<Grain opacity={0.16} />
		</AbsoluteFill>
	);
};
