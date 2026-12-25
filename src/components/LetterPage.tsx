import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { Letter } from '../data/alphabet';
import { colors, fonts } from '../theme';
import { shiftHue } from '../utils/color';
import { LetterIcon } from './LetterIcon';

/** Degrees of hue between the highlighted first letters of consecutive words. */
const HUE_DELTA = 45;

type Props = {
  letter: Letter;
  width: number;
  height: number;
  landscape: boolean;
  hasPrevious: boolean;
  hasNext: boolean;
  onIconPress: () => void;
};

export function LetterPage({
  letter,
  width,
  height,
  landscape,
  hasPrevious,
  hasNext,
  onIconPress,
}: Props) {
  const insets = useSafeAreaInsets();

  const icon = (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={letter.animal}
      onPress={onIconPress}
      style={({ pressed }) => [styles.icon, pressed && styles.pressed]}>
      <LetterIcon name={letter.id} size={64} />
    </Pressable>
  );

  const words = (
    <ScrollView
      style={styles.fill}
      contentContainerStyle={[styles.words, { paddingRight: 16 + insets.right }]}>
      {letter.words.map((word, index) => (
        <Text key={word} style={styles.word}>
          <Text style={[styles.firstLetter, { color: shiftHue(letter.color, index * HUE_DELTA) }]}>
            {word.slice(0, 1)}
          </Text>
          {word.slice(1)}
        </Text>
      ))}
    </ScrollView>
  );

  const nameBar = (
    <View
      style={[styles.nameBar, { backgroundColor: letter.color, paddingBottom: 8 + insets.bottom }]}>
      <View style={[styles.dot, !hasPrevious && styles.hidden]} />
      <Text maxFontSizeMultiplier={1.3} style={styles.name}>
        {letter.name}
      </Text>
      <View style={[styles.dot, !hasNext && styles.hidden]} />
    </View>
  );

  if (landscape) {
    return (
      <View style={[styles.landscape, { width, height }]}>
        {words}
        <View style={styles.fill}>
          <View style={styles.fill}>{icon}</View>
          {nameBar}
        </View>
      </View>
    );
  }

  return (
    <View style={{ width, height }}>
      {icon}
      {words}
      {nameBar}
    </View>
  );
}

const styles = StyleSheet.create({
  landscape: { flexDirection: 'row-reverse' },
  fill: { flex: 1 },
  icon: { alignSelf: 'center', padding: 24 },
  pressed: { opacity: 0.6 },
  words: { padding: 16 },
  word: {
    color: colors.textSecondary,
    fontFamily: fonts.regular,
    fontSize: 24,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  firstLetter: { fontFamily: fonts.medium, fontSize: 36 },
  nameBar: {
    paddingTop: 8,
    paddingHorizontal: 35,
    flexDirection: 'row-reverse',
    alignItems: 'center',
  },
  name: {
    flex: 1,
    color: 'white',
    fontFamily: fonts.regular,
    fontSize: 48,
    textAlign: 'center',
  },
  dot: { width: 20, height: 20, borderRadius: 10, backgroundColor: 'white', opacity: 0.3 },
  hidden: { opacity: 0 },
});
