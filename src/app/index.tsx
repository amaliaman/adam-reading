import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AboutDialog } from '../components/AboutDialog';
import { GlyphButton } from '../components/GlyphButton';
import { Header } from '../components/Header';
import { LetterCard } from '../components/LetterCard';
import { alphabet } from '../data/alphabet';
import { strings } from '../strings';
import { colors } from '../theme';

const MIN_CARD_WIDTH = 120;
const GRID_PADDING = 8;

export default function AlphabetScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  const safeWidth = width - insets.left - insets.right;
  const columns = Math.max(1, Math.floor(safeWidth / MIN_CARD_WIDTH));
  const cardWidth = Math.floor((safeWidth - 2 * GRID_PADDING) / columns);

  return (
    <View style={styles.screen}>
      <Header
        color={colors.primary}
        end={
          <GlyphButton
            glyph="menu"
            color="white"
            label={strings.menu}
            onPress={() => setMenuOpen(true)}
          />
        }
      />
      <ScrollView
        contentContainerStyle={[
          styles.grid,
          {
            paddingLeft: GRID_PADDING + insets.left,
            paddingRight: GRID_PADDING + insets.right,
            paddingBottom: GRID_PADDING + insets.bottom,
          },
        ]}>
        {alphabet.map((letter) => (
          <LetterCard
            key={letter.id}
            letter={letter}
            width={cardWidth}
            onPress={() => router.navigate({ pathname: '/letter/[id]', params: { id: letter.id } })}
          />
        ))}
      </ScrollView>

      {menuOpen && (
        <Pressable
          accessibilityLabel={strings.close}
          style={styles.menuBackdrop}
          onPress={() => setMenuOpen(false)}>
          <Pressable
            accessibilityRole="menuitem"
            style={[styles.menu, { top: insets.top + 4, left: insets.left + 4 }]}
            onPress={() => {
              setMenuOpen(false);
              setAboutOpen(true);
            }}>
            <Text style={styles.menuItem}>{strings.about}</Text>
          </Pressable>
        </Pressable>
      )}
      <AboutDialog visible={aboutOpen} onClose={() => setAboutOpen(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  grid: { paddingTop: GRID_PADDING, flexDirection: 'row-reverse', flexWrap: 'wrap' },
  menuBackdrop: { ...StyleSheet.absoluteFill, zIndex: 2 },
  menu: {
    position: 'absolute',
    minWidth: 160,
    padding: 16,
    borderRadius: 4,
    backgroundColor: colors.surface,
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
  },
  menuItem: { color: colors.text, fontSize: 16, textAlign: 'right' },
});
