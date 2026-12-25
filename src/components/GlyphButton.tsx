import { Pressable, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';

// Material icons, 24x24 viewBox.
const glyphs = {
  // Points right: "back" in a right-to-left layout.
  back: 'M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z',
  menu: 'M12 8a2 2 0 100-4 2 2 0 000 4zm0 2a2 2 0 100 4 2 2 0 000-4zm0 6a2 2 0 100 4 2 2 0 000-4z',
  close:
    'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
};

type Props = {
  glyph: keyof typeof glyphs;
  color: string;
  label: string;
  onPress: () => void;
};

export function GlyphButton({ glyph, color, label, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
      <Svg width={24} height={24} viewBox="0 0 24 24">
        <Path fill={color} d={glyphs[glyph]} />
      </Svg>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.5 },
});
