import React from 'react';
import {staticFile} from 'remotion';
import {Audio} from '@remotion/media';

// Narasi: public/vo/narasi.wav | Musik + efek suara: public/audio/bgm.wav (dibuat oleh scripts/make_bgm.py)
export const VO_ENABLED = true;
export const BGM_ENABLED = true;

export const VO: React.FC = () => (
	<>
		{VO_ENABLED && <Audio src={staticFile('vo/narasi.wav')} />}
		{BGM_ENABLED && <Audio src={staticFile('audio/bgm.wav')} volume={0.6} />}
	</>
);
