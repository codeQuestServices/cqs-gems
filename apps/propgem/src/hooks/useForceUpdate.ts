import { useState, useEffect, useCallback } from 'react';
import { Platform } from 'react-native';
import * as Application from 'expo-application';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface RemoteAppConfig {
  min_required_version_android: number;
  min_required_version_ios: string | number;
  latest_version: string;
  update_url_android: string;
  update_url_ios: string;
  update_title?: string;
  update_message?: string;
  force_update_enabled: boolean;
}

export interface ForceUpdateState {
  isForceUpdateRequired: boolean;
  isBypassAllowed: boolean;
  isLoopDetected: boolean;
  updateUrl: string;
  updateTitle: string;
  updateMessage: string;
  isChecking: boolean;
  checkForceUpdate: () => Promise<void>;
  recordUpdateRedirect: () => Promise<void>;
  dismissModal: () => void;
}

const STORAGE_KEYS = {
  ATTEMPT_COUNT: '@propgem_update_attempt_count',
  LAST_TIMESTAMP: '@propgem_last_update_redirect_timestamp',
  LAST_BUILD: '@propgem_last_attempted_build_version',
};

const LOOP_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_ATTEMPTS_BEFORE_LOOP = 2;
const MAX_REALISTIC_BUILD_DIFF = 10; // Sanity check for misconfigured remote versions

const DEFAULT_CONFIG: RemoteAppConfig = {
  min_required_version_android: 1,
  min_required_version_ios: '1.0.0',
  latest_version: '1.0.1',
  update_url_android: 'https://play.google.com/store/apps/details?id=com.cqs.propgem',
  update_url_ios: 'https://apps.apple.com/app/propgem/id6440000000',
  update_title: 'Update Required',
  update_message:
    'A critical update is required to continue using PropGem. Please update to the latest version to ensure stability and uninterrupted financial modeling.',
  force_update_enabled: false,
};

const REMOTE_CONFIG_URL = 'https://codequestservices.com/config/propgem.json';


/**
 * Hook to check remote version requirements with local loop detection & bounds sanity checks.
 */
export function useForceUpdate(): ForceUpdateState {
  const [isForceUpdateRequired, setIsForceUpdateRequired] = useState<boolean>(false);
  const [isBypassAllowed, setIsBypassAllowed] = useState<boolean>(false);
  const [isLoopDetected, setIsLoopDetected] = useState<boolean>(false);
  const [isDismissed, setIsDismissed] = useState<boolean>(false);

  const [updateUrl, setUpdateUrl] = useState<string>(
    Platform.OS === 'ios' ? DEFAULT_CONFIG.update_url_ios : DEFAULT_CONFIG.update_url_android
  );
  const [updateTitle, setUpdateTitle] = useState<string>(DEFAULT_CONFIG.update_title || 'Update Required');
  const [updateMessage, setUpdateMessage] = useState<string>(
    DEFAULT_CONFIG.update_message || 'Please update your application.'
  );
  const [isChecking, setIsChecking] = useState<boolean>(true);

  const checkForceUpdate = useCallback(async () => {
    if (Platform.OS === 'web') {
      setIsChecking(false);
      return;
    }

    try {
      setIsChecking(true);

      // 1. Check local loop detection state from AsyncStorage
      const currentBuildVersionStr = Application.nativeBuildVersion || '1';
      const currentBuildNumber = parseInt(currentBuildVersionStr, 10) || 1;

      let loopDetected = false;
      try {
        const [savedCountStr, savedTimestampStr, savedBuild] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.ATTEMPT_COUNT),
          AsyncStorage.getItem(STORAGE_KEYS.LAST_TIMESTAMP),
          AsyncStorage.getItem(STORAGE_KEYS.LAST_BUILD),
        ]);

        const attemptCount = savedCountStr ? parseInt(savedCountStr, 10) : 0;
        const lastTimestamp = savedTimestampStr ? parseInt(savedTimestampStr, 10) : 0;

        // Reset if build version actually updated
        if (savedBuild && savedBuild !== currentBuildVersionStr) {
          await AsyncStorage.multiRemove([
            STORAGE_KEYS.ATTEMPT_COUNT,
            STORAGE_KEYS.LAST_TIMESTAMP,
            STORAGE_KEYS.LAST_BUILD,
          ]);
        } else if (
          attemptCount >= MAX_ATTEMPTS_BEFORE_LOOP &&
          Date.now() - lastTimestamp < LOOP_WINDOW_MS
        ) {
          loopDetected = true;
          setIsLoopDetected(true);
          setIsBypassAllowed(true);
        }
      } catch (err) {
        if (__DEV__) console.warn('[useForceUpdate] Error reading loop detection state:', err);
      }

      // 2. Fetch remote config with 4-second timeout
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
        config = DEFAULT_CONFIG;
      }

      // 3. Master Kill-Switch Check
      if (!config.force_update_enabled) {
        setIsForceUpdateRequired(false);
        setIsBypassAllowed(false);
        return;
      }

      let isOutdated = false;
      let buildDifference = 0;

      if (Platform.OS === 'android') {
        const minAndroid =
          typeof config.min_required_version_android === 'number'
            ? config.min_required_version_android
            : parseInt(String(config.min_required_version_android), 10) || 1;
        isOutdated = currentBuildNumber < minAndroid;
        buildDifference = minAndroid - currentBuildNumber;
        setUpdateUrl(config.update_url_android || DEFAULT_CONFIG.update_url_android);
      } else if (Platform.OS === 'ios') {
        const currentIosVersion = Application.nativeApplicationVersion || '1.0.0';
        const minIosStr = String(config.min_required_version_ios || '1.0.0');
        const minIosNum = parseInt(minIosStr, 10);
        if (!isNaN(minIosNum) && !minIosStr.includes('.')) {
          isOutdated = currentBuildNumber < minIosNum;
          buildDifference = minIosNum - currentBuildNumber;
        } else {
          const curParts = currentIosVersion.split('.').map((n) => parseInt(n, 10) || 0);
          const minParts = minIosStr.split('.').map((n) => parseInt(n, 10) || 0);
          const curVal = (curParts[0] || 0) * 10000 + (curParts[1] || 0) * 100 + (curParts[2] || 0);
          const minVal = (minParts[0] || 0) * 10000 + (minParts[1] || 0) * 100 + (minParts[2] || 0);
          isOutdated = curVal < minVal;
        }
        setUpdateUrl(config.update_url_ios || DEFAULT_CONFIG.update_url_ios);
      }

      // 4. Bounds Sanity Check
      if (isOutdated && buildDifference > MAX_REALISTIC_BUILD_DIFF) {
        if (__DEV__) {
          console.warn(
            `[useForceUpdate] Extreme version gap detected (${buildDifference} versions). Allowing bypass as a safeguard.`
          );
        }
        setIsBypassAllowed(true);
      }

      if (loopDetected) {
        setIsBypassAllowed(true);
      }

      setIsForceUpdateRequired(isOutdated);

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

  const recordUpdateRedirect = useCallback(async () => {
    try {
      const currentBuildVersionStr = Application.nativeBuildVersion || '1';
      const savedCountStr = await AsyncStorage.getItem(STORAGE_KEYS.ATTEMPT_COUNT);
      const currentCount = savedCountStr ? parseInt(savedCountStr, 10) : 0;

      await Promise.all([
        AsyncStorage.setItem(STORAGE_KEYS.ATTEMPT_COUNT, String(currentCount + 1)),
        AsyncStorage.setItem(STORAGE_KEYS.LAST_TIMESTAMP, String(Date.now())),
        AsyncStorage.setItem(STORAGE_KEYS.LAST_BUILD, currentBuildVersionStr),
      ]);
    } catch (err) {
      if (__DEV__) console.warn('[useForceUpdate] Error saving redirect attempt:', err);
    }
  }, []);

  const dismissModal = useCallback(() => {
    setIsDismissed(true);
  }, []);

  useEffect(() => {
    let cancelled = false;
    Promise.resolve().then(() => {
      if (!cancelled) {
        void checkForceUpdate();
      }
    });
    return () => {
      cancelled = true;
    };
  }, [checkForceUpdate]);

  return {
    isForceUpdateRequired: isForceUpdateRequired && !isDismissed,
    isBypassAllowed,
    isLoopDetected,
    updateUrl,
    updateTitle,
    updateMessage,
    isChecking,
    checkForceUpdate,
    recordUpdateRedirect,
    dismissModal,
  };
}
