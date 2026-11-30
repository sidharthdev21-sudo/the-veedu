import React from 'react';
import { Composition, Still } from 'remotion';
import { ShopifyJourney, SceneStill } from './Video';
import timeline from './timeline.json';

const S = (id: string, scene: string, line?: number) => <Still id={id} component={SceneStill} defaultProps={{ id: scene, line }} width={1920} height={1080} />;
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="ShopifyJourney" component={ShopifyJourney} durationInFrames={timeline.durationInFrames} fps={timeline.fps} width={1920} height={1080} />
    {['intro', 'instagram', 'whatsapp', 'test', 'breaks', 'insight', 'options', 'score', 'why', 'trust', 'loop'].map((s) => <React.Fragment key={s}>{S(s, s)}</React.Fragment>)}
    {S('buildProducts', 'build', 2)}
    {S('buildSku', 'build')}
  </>
);
