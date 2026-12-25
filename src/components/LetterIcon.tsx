import Svg, { Path } from 'react-native-svg';

import { iconPaths, type IconName } from '../data/iconPaths';

export function LetterIcon({ name, size }: { name: IconName; size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 512 512">
      {iconPaths[name].map(([fill, d], index) => (
        <Path key={index} fill={fill} d={d} />
      ))}
    </Svg>
  );
}
