import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { strings } from '../strings';
import { darken } from '../utils/color';

type Props = {
  color: string;
  subtitle?: string;
  /** Shown on the right, before the title. */
  start?: ReactNode;
  /** Shown on the left, after the title. */
  end?: ReactNode;
};

/** App bar with a darker strip behind the system status bar. */
export function Header({ color, subtitle, start, end }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.container, { backgroundColor: color }]}>
      <View style={{ height: insets.top, backgroundColor: darken(color) }} />
      <View style={[styles.bar, { marginLeft: insets.left, marginRight: insets.right }]}>
        {start}
        <View style={styles.titles}>
          <Text accessibilityRole="header" numberOfLines={1} style={styles.title}>
            {strings.appName}
          </Text>
          {subtitle && (
            <Text numberOfLines={1} style={styles.subtitle}>
              {subtitle}
            </Text>
          )}
        </View>
        {end}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { zIndex: 1, boxShadow: '0 2px 4px rgba(0, 0, 0, 0.25)' },
  bar: { minHeight: 56, paddingHorizontal: 4, flexDirection: 'row-reverse', alignItems: 'center' },
  titles: { flex: 1, paddingHorizontal: 12 },
  title: { color: 'white', fontSize: 20, textAlign: 'right' },
  subtitle: { color: 'rgba(255, 255, 255, 0.8)', fontSize: 16, textAlign: 'right' },
});
