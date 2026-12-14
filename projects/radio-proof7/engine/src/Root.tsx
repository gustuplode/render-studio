import { Composition } from "remotion";
import { FPS, HEIGHT, WIDTH } from "./kit/theme";
import { Proof1, Proof2, Proof3 } from "./shorts/proof7/scenesA";
import { Proof4, Proof5, Proof6, Proof7 } from "./shorts/proof7/scenesB";

// the-radio-tv-shorts: one real coded hero proof frame per idea, frame 45 of 90.
export const Root: React.FC = () => (
  <>
    <Composition id="Proof1" component={Proof1} durationInFrames={90} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="Proof2" component={Proof2} durationInFrames={90} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="Proof3" component={Proof3} durationInFrames={90} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="Proof4" component={Proof4} durationInFrames={90} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="Proof5" component={Proof5} durationInFrames={90} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="Proof6" component={Proof6} durationInFrames={90} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="Proof7" component={Proof7} durationInFrames={90} fps={FPS} width={WIDTH} height={HEIGHT} />
  </>
);
