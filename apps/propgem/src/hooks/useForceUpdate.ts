import { useState, useEffect, useCallback } from 'react';
import { Platform } from 'react-native';
import * as Application from 'expo-application';

export interface RemoteAppConfig {
  min_required_version_android: number;
  min_required_version_ios: number;
  latest_version: string;
  update_url_android: string;
  update_url_ios: string;
  update_title?: string;
  update_message?: string;
  force_update_enabled: boolean;
}

export interface ForceUpdateState {
  isForceUpdateRequired: boolean;
  updateUrl: string;
  updateTitle: string;
  updateMessage: string;
  isChecking: boolean;
  checkForceUpdate: () => Promise<void>;
}

const DEFAULT_CONFIG: RemoteAppConfig = {
  min_required_version_android: 1,
  min_required_version_ios: 1,
  latest_version: '1.0.1',
  update_url_android: 'https://play.google.com/store/apps/details?id=com.cqs.propgem',
  update_url_ios: 'https://apps.apple.com/app/propgem/id6440000000',
  update_title: 'Update Required',
  update_message:
    'A critical update is required to continue using PropGem. Please update to the latest version to ensure stability and uninterrupted financial modeling.',
  force_update_enabled: false,
};

// Optional remote endpoint; falls back gracefully if unreachable
const REMOTE_CONFIG_URL = 'https://codequestservices.com/api/propgem/config.json';

/**
 * Hook to check remote version requirements and determine if a native force update is mandatory.
 */
export function useForceUpdate(): ForceUpdateState {
  const [isForceUpdateRequired, setIsForceUpdateRequired] = useState<boolean>(false);
  const [updateUrl, setUpdateUrl] = useState<string>(
    Platform.OS === 'ios' ? DEFAULT_CONFIG.update_url_ios : DEFAULT_CONFIG.update_url_android
  );
  const [updateTitle, setUpdateTitle] = useState<string>(DEFAULT_CONFIG.update_title || 'Update Required');
  const [updateMessage, setUpdateMessage] = useState<string>(
    DEFAULT_CONFIG.update_message || 'Please update your application.'
  );
  const [isChecking, setIsChecking] = useState<boolean>(true);

  const checkForceUpdate = useCallback(async () => {
    // Skip native binary version check on web or development simulator
    if (Platform.OS === 'web') {
      setIsChecking(false);
      return;
    }

    try {
      setIsChecking(true);

      // Fetch remote config with 4-second timeout to prevent blocking startup
      let config: RemoteAppConfig = DEFAULT_CONFIG;
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 4000);

        const response = await fetch(REMOTE_CONFIG_URL, {
          signal: controller.signal,
          headers: { 'Cache-Control': 'no-cache' },
        });
        clearTimeout(timeoutId);

        if (response.ok) {
          const remoteJson = await response.json();
          config = { ...DEFAULT_CONFIG, ...remoteJson };
        }
      } catch {
        // Fallback gracefully when remote server is offline or unavailable
        config = DEFAULT_CONFIG;
      }

      if (!config.force_update_enabled) {
        setIsForceUpdateRequired(false);
        return;
      }

      const nativeBuildVersionStr = Application.nativeBuildVersion || '1';
      const currentBuildNumber = parseInt(nativeBuildVersionStr, 10) || 1;

      if (Platform.OS === 'android') {
        const isOutdated = currentBuildNumber < config.min_required_version_android;
        setIsForceUpdateRequired(isOutdated);
        setUpdateUrl(config.update_url_android);
      } else if (Platform.OS === 'ios') {
        const isOutdated = currentBuildNumber < config.min_required_version_ios;
        setIsForceUpdateRequired(isOutdated);
        setUpdateUrl(config.update_url_ios);
      }

      if (config.update_title) setUpdateTitle(config.update_title);
      if (config.update_message) setUpdateMessage(config.update_message);
    } catch (err) {
      if (__DEV__) {
        console.warn('[useForceUpdate] Error evaluating remote config:', err);
      }
      setIsForceUpdateRequired(false);
    } finally {
      setIsChecking(false);
    }
  }, []);

  useEffect(() => {
    checkForceUpdate();
  }, [checkForceUpdate]);

  return {
    isForceUpdateRequired,
    updateUrl,
    updateTitle,
    updateMessage,
    isChecking,
    checkForceUpdate,
  };
}
