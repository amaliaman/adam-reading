import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  FlatList,
  StyleSheet,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';

import { GlyphButton } from '../../components/GlyphButton';
import { Header } from '../../components/Header';
import { LetterPage } from '../../components/LetterPage';
import { useToast } from '../../components/Toast';
import { alphabet } from '../../data/alphabet';
import { strings } from '../../strings';
import { colors } from '../../theme';

// The alphabet runs right to left, so its first letter is the rightmost page.
const pages = [...alphabet].reverse();
const LAST_PAGE = pages.length - 1;

export default function LetterScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { showToast, toast } = useToast();
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [page, setPage] = useState(() => {
    const index = pages.findIndex((letter) => letter.id === id);
    return index === -1 ? LAST_PAGE : index;
  });
  const { width, height } = size;
  const letter = pages[page];

  // Follow the page nearest to the finger, so the header recolours mid-swipe
  // and reverts if the swipe is cancelled.
  const onScroll = ({ nativeEvent }: NativeSyntheticEvent<NativeScrollEvent>) => {
    // While rotating, events from the old layout can still arrive.
    if (Math.abs(nativeEvent.layoutMeasurement.width - width) > 1) return;
    const nearest = Math.round(nativeEvent.contentOffset.x / width);
    setPage(Math.min(LAST_PAGE, Math.max(0, nearest)));
  };

  return (
    <View style={styles.screen}>
      <Header
        color={letter.color}
        subtitle={`${letter.character} - ${letter.name}`}
        start={
          <GlyphButton
            glyph="back"
            color="white"
            label={strings.back}
            onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
          />
        }
      />
      <View style={styles.pager} onLayout={({ nativeEvent }) => setSize(nativeEvent.layout)}>
        {width > 0 && (
          <FlatList
            // Remount on rotation: page offsets depend on the width.
            key={width}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            data={pages}
            keyExtractor={(item) => item.id}
            initialScrollIndex={page}
            initialNumToRender={1}
            windowSize={3}
            getItemLayout={(_, index) => ({ length: width, offset: width * index, index })}
            onScroll={onScroll}
            scrollEventThrottle={16}
            renderItem={({ item, index }) => (
              <LetterPage
                letter={item}
                width={width}
                height={height}
                landscape={width > height}
                hasPrevious={index < LAST_PAGE}
                hasNext={index > 0}
                onIconPress={() => showToast(item.animal)}
              />
            )}
          />
        )}
      </View>
      {toast}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  pager: { flex: 1 },
});
