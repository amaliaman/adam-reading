import Constants from 'expo-constants';
import { Linking, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { strings } from '../strings';
import { colors } from '../theme';
import { GlyphButton } from './GlyphButton';

const EMAIL = 'amaliagilad@gmail.com';
const ICONS_URL = 'www.flaticon.com/authors/freepik';

type Props = { visible: boolean; onClose: () => void };

export function AboutDialog({ visible, onClose }: Props) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      supportedOrientations={['portrait', 'landscape']}>
      <View style={styles.backdrop}>
        <Pressable
          accessibilityElementsHidden
          importantForAccessibility="no"
          style={StyleSheet.absoluteFill}
          onPress={onClose}
        />
        <View style={styles.dialog}>
          <GlyphButton
            glyph="close"
            color={colors.primary}
            label={strings.close}
            onPress={onClose}
          />
          <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
            <Text style={styles.title}>{strings.version}</Text>
            <Text style={styles.item}>{Constants.expoConfig?.version}</Text>

            <Text style={styles.title}>{strings.developer}</Text>
            <Text style={styles.item}>
              amaliapps:{' '}
              <Text style={styles.link} onPress={() => openLink(`mailto:${EMAIL}`)}>
                {EMAIL}
              </Text>
            </Text>

            <Text style={styles.title}>{strings.icons}</Text>
            <Text style={styles.item}>
              Freepik from Flaticon:{' '}
              <Text style={styles.link} onPress={() => openLink(`https://${ICONS_URL}`)}>
                {ICONS_URL}
              </Text>
            </Text>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

function openLink(url: string) {
  // Rejects when nothing can handle the link, e.g. no mail app is set up.
  Linking.openURL(url).catch(() => {});
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  dialog: {
    maxWidth: 400,
    maxHeight: '100%',
    padding: 8,
    backgroundColor: colors.surface,
  },
  scroll: { flexGrow: 0 },
  content: { paddingHorizontal: 8, paddingBottom: 8, gap: 16 },
  title: { color: colors.text, fontSize: 18, fontWeight: 'bold', textAlign: 'right' },
  item: { color: colors.textSecondary, fontSize: 14, textAlign: 'right' },
  link: { color: '#c2185b', textDecorationLine: 'underline' },
});
