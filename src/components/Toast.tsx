import { useCallback, useEffect, useState } from 'react';
import { AccessibilityInfo, StyleSheet, Text, View } from 'react-native';

const DURATION_MS = 2000;

/** Short-lived message, like Android's Toast but available on iOS too. */
export function useToast() {
  // A new object per call, so repeating a message restarts the timer.
  const [toast, setToast] = useState<{ message: string } | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), DURATION_MS);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((message: string) => {
    setToast({ message });
    AccessibilityInfo.announceForAccessibility(message);
  }, []);

  const element = toast && (
    <View style={styles.overlay}>
      <Text style={styles.toast}>{toast.message}</Text>
    </View>
  );

  return { showToast, toast: element };
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    left: 24,
    right: 24,
    bottom: 128,
    alignItems: 'center',
    pointerEvents: 'none',
  },
  toast: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: 'rgba(50, 50, 50, 0.92)',
    color: 'white',
    fontSize: 18,
  },
});
