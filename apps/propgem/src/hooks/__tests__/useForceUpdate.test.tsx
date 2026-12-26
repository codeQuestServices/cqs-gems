import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';

const mockStorage = new Map<string, string>();
const mockPlatform = { OS: 'android' as 'android' | 'ios' | 'web' };
const mockApplication = {
  nativeBuildVersion: '2',
  nativeApplicationVersion: '1.0.1',
};

jest.mock('react-native', () => ({ Platform: mockPlatform }));
jest.mock('expo-application', () => mockApplication);
jest.mock('@react-native-async-storage/async-storage', () => ({
  __esModule: true,
  default: {
    getItem: jest.fn(async (key: string) => mockStorage.get(key) ?? null),
    setItem: jest.fn(async (key: string, value: string) => {
      mockStorage.set(key, value);
    }),
    multiRemove: jest.fn(async (keys: string[]) => {
      keys.forEach((k) => mockStorage.delete(k));
    }),
  },
}));

import { useForceUpdate, RemoteAppConfig } from '../useForceUpdate';

(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;

async function flushPromises() {
  await act(async () => {
    await new Promise((resolve) => setImmediate(resolve));
  });
}

function renderForceUpdateHook() {
  let latest!: ReturnType<typeof useForceUpdate>;
  function Harness() {
    latest = useForceUpdate();
    return null;
  }

  let renderer!: TestRenderer.ReactTestRenderer;
  act(() => {
    renderer = TestRenderer.create(<Harness />);
  });

  return {
    get current() {
      return latest;
    },
    unmount: () => {
      act(() => {
        renderer.unmount();
      });
    },
  };
}

function mockRemoteConfig(config: Partial<RemoteAppConfig>) {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => config,
  }) as unknown as typeof fetch;
}

describe('useForceUpdate', () => {
  beforeEach(() => {
    mockStorage.clear();
    jest.clearAllMocks();
    mockPlatform.OS = 'android';
    mockApplication.nativeBuildVersion = '2';
    mockApplication.nativeApplicationVersion = '1.0.1';
  });

  it('skips remote check on web', async () => {
    mockPlatform.OS = 'web';
    const fetchSpy = jest.fn();
    global.fetch = fetchSpy as unknown as typeof fetch;

    const hook = renderForceUpdateHook();
    await flushPromises();

    expect(hook.current.isChecking).toBe(false);
    expect(hook.current.isForceUpdateRequired).toBe(false);
    expect(fetchSpy).not.toHaveBeenCalled();
    hook.unmount();
  });

  it('respects master kill-switch when force_update_enabled is false', async () => {
    mockRemoteConfig({
      force_update_enabled: false,
      min_required_version_android: 99,
    });

    const hook = renderForceUpdateHook();
    await flushPromises();

    expect(hook.current.isChecking).toBe(false);
    expect(hook.current.isForceUpdateRequired).toBe(false);
    hook.unmount();
  });

  it('requires update on Android when build version is below minimum', async () => {
    mockRemoteConfig({
      force_update_enabled: true,
      min_required_version_android: 5,
      update_title: 'Critical Security Update',
    });

    const hook = renderForceUpdateHook();
    await flushPromises();

    expect(hook.current.isForceUpdateRequired).toBe(true);
    expect(hook.current.isBypassAllowed).toBe(false);
    expect(hook.current.updateTitle).toBe('Critical Security Update');

    act(() => {
      hook.current.dismissModal();
    });
    expect(hook.current.isForceUpdateRequired).toBe(false);
    hook.unmount();
  });

  it('compares iOS semver strings accurately', async () => {
    mockPlatform.OS = 'ios';
    mockApplication.nativeApplicationVersion = '1.0.9';
    mockRemoteConfig({
      force_update_enabled: true,
      min_required_version_ios: '1.1.0',
    });

    const hook = renderForceUpdateHook();
    await flushPromises();

    expect(hook.current.isForceUpdateRequired).toBe(true);
    hook.unmount();
  });

  it('enables bypass when extreme build version gap is detected', async () => {
    mockRemoteConfig({
      force_update_enabled: true,
      min_required_version_android: 50,
    });

    const hook = renderForceUpdateHook();
    await flushPromises();

    expect(hook.current.isForceUpdateRequired).toBe(true);
    expect(hook.current.isBypassAllowed).toBe(true);
    hook.unmount();
  });

  it('enables bypass when update redirect loop is detected', async () => {
    mockStorage.set('@propgem_update_attempt_count', '2');
    mockStorage.set('@propgem_last_update_redirect_timestamp', String(Date.now()));
    mockStorage.set('@propgem_last_attempted_build_version', '2');

    mockRemoteConfig({
      force_update_enabled: true,
      min_required_version_android: 4,
    });

    const hook = renderForceUpdateHook();
    await flushPromises();

    expect(hook.current.isForceUpdateRequired).toBe(true);
    expect(hook.current.isLoopDetected).toBe(true);
    expect(hook.current.isBypassAllowed).toBe(true);
    hook.unmount();
  });
});
