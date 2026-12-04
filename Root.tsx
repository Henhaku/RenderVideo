import React from 'react';
import {Composition, Folder} from 'remotion';
import {Kemarau, comps} from './Kemarau';
import {SCENES, TOTAL_FRAMES, sceneInfo} from './timing';

const base = {width: 1080, height: 1920, fps: 30} as const;

export const RemotionRoot: React.FC = () => (
	<>
		<Folder name="Scenes">
			{SCENES.map((sc, i) => (
				<Composition key={sc.name} id={`Scene${i + 1}`} component={comps[i]} durationInFrames={sceneInfo(i).frames} {...base} />
			))}
		</Folder>
		<Composition id="Kemarau" component={Kemarau} durationInFrames={TOTAL_FRAMES} {...base} />
	</>
);
