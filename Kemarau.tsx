import React from 'react';
import {TransitionSeries, linearTiming, springTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {wipe} from '@remotion/transitions/wipe';
import {clockWipe} from '@remotion/transitions/clock-wipe';
import {Scene1Hook} from './scenes/Scene1Hook';
import {Scene2Kebakaran} from './scenes/Scene2Kebakaran';
import {Scene3SuhuLaut} from './scenes/Scene3SuhuLaut';
import {Scene4Data} from './scenes/Scene4Data';
import {Scene5Gambut} from './scenes/Scene5Gambut';
import {Scene6Outro} from './scenes/Scene6Outro';
import {SCENES, TRANS, sceneInfo} from './timing';
import {VO} from './VO';

export const comps = [Scene1Hook, Scene2Kebakaran, Scene3SuhuLaut, Scene4Data, Scene5Gambut, Scene6Outro];

const spr = springTiming({config: {damping: 200}, durationInFrames: TRANS});

const pres = (i: number) => {
	switch (i) {
		case 0:
			return <TransitionSeries.Transition presentation={clockWipe({width: 1080, height: 1920})} timing={spr} />;
		case 1:
			return <TransitionSeries.Transition presentation={slide({direction: 'from-bottom'})} timing={spr} />;
		case 2:
			return <TransitionSeries.Transition presentation={wipe({direction: 'from-left'})} timing={spr} />;
		case 3:
			return <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={spr} />;
		default:
			return <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: TRANS})} />;
	}
};

// Tiap scene dipanjangkan TRANS frame karena crossfade menumpuk dengan scene berikutnya,
// sehingga scene berikutnya tetap mulai tepat di batas nominalnya (sinkron dengan narasi).
export const Kemarau: React.FC = () => (
	<>
		<TransitionSeries>
			{SCENES.map((sc, i) => {
				const C = comps[i];
				const last = i === SCENES.length - 1;
				return (
					<React.Fragment key={sc.name}>
						<TransitionSeries.Sequence name={`${i + 1} ${sc.name}`} durationInFrames={sceneInfo(i).frames + (last ? 0 : TRANS)}>
							<C />
						</TransitionSeries.Sequence>
						{!last && pres(i)}
					</React.Fragment>
				);
			})}
		</TransitionSeries>
		<VO />
	</>
);
