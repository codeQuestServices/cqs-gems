import * as Updates from 'expo-updates';
import { Platform } from 'react-native';

export interface OTAUpdateResult {
  isUpdateAvailable: boolean;
  isUpdatePending: boolean;
  error?: Error;
}

/**
 * Checks for and automatically downloads Over-The-Air (OTA) updates via EAS Updates.
 * Safe for dev, web, and offline environments.
 */
export async function checkForAndApplyOTAUpdate(autoReload: boolean = true): Promise<OTAUpdateResult> {
  // OTA updates only operate in standalone production builds
  if (__DEV__ || Platform.OS === 'web' || !Updates.isEnabled) {
    return { isUpdateAvailable: false, isUpdatePending: false };
  }

  try {
    const updateCheck = await Updates.checkForUpdateAsync();

    if (updateCheck.isAvailable) {
      const fetchResult = await Updates.fetchUpdateAsync();

      if (fetchResult.isNew) {
        if (autoReload) {
          await Updates.reloadAsync();
        }
        return { isUpdateAvailable: true, isUpdatePending: true };
      }
    }

    return { isUpdateAvailable: false, isUpdatePending: false };
  } catch (error: unknown) {
    if (__DEV__) {
      console.warn('[Updates] Failed to check or apply OTA update:', error);
    }
    return {
      isUpdateAvailable: false,
      isUpdatePending: false,
      error: error instanceof Error ? error : new Error(String(error)),
    };
  }
}

/**
 * Manually trigger application reload to activate a downloaded OTA update.
 */
export async function reloadApp(): Promise<void> {
  if (Updates.isEnabled && Platform.OS !== 'web') {
    try {
      await Updates.reloadAsync();
    } catch (err) {
      if (__DEV__) {
        console.warn('[Updates] reloadAsync error:', err);
      }
    }
  }
}
