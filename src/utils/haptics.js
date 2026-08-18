/**
 * MindSpectrum - Mobil Dokunsal Geri Bildirim (Haptic Feedback)
 */

export function triggerHaptic(type = 'light') {
  try {
    if (typeof window !== 'undefined' && 'navigator' in window && 'vibrate' in navigator) {
      if (type === 'light') {
        navigator.vibrate(10);
      } else if (type === 'medium') {
        navigator.vibrate(20);
      } else if (type === 'success') {
        navigator.vibrate([10, 30, 15]);
      }
    }
  } catch (e) {
    // Ignore if not supported
  }
}
