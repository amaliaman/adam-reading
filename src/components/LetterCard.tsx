import { Pressable, StyleSheet, Text } from 'react-native';

import type { Letter } from '../data/alphabet';
import { colors, fonts } from '../theme';
import { LetterIcon } from './LetterIcon';

type Props = { letter: Letter; width: number; onPress: () => void };

export function LetterCard({ letter, width, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={letter.name}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { width: width - 2 * MARGIN },
        pressed && styles.pressed,
      ]}>
      <Text maxFontSizeMultiplier={1.2} style={[styles.character, { color: letter.color }]}>
        {letter.character}
      </Text>
      <LetterIcon name={letter.id} size={32} />
    </Pressable>
  );
}

const MARGIN = 8;

const styles = StyleSheet.create({
  card: {
    margin: MARGIN,
    paddingHorizontal: 8,
    minHeight: 64,
    borderRadius: 8,
    backgroundColor: colors.surface,
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.25)',
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pressed: { backgroundColor: '#eeeeee' },
  character: { fontFamily: fonts.medium, fontSize: 40 },
});
