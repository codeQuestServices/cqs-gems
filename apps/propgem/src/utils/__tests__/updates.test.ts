const mockUpdates = {
  isEnabled: true,
  checkForUpdateAsync: jest.fn(),
  fetchUpdateAsync: jest.fn(),
  reloadAsync: jest.fn(),
};

const mockPlatform = { OS: 'android' as 'android' | 'ios' | 'web' };

jest.mock('expo-updates', () => mockUpdates);
jest.mock('react-native', () => ({ Platform: mockPlatform }));

import { checkForAndApplyOTAUpdate, reloadApp } from '../updates';

describe('OTA updates utility', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUpdates.isEnabled = true;
    mockPlatform.OS = 'android';
  });

  it('skips OTA checks on web', async () => {
    mockPlatform.OS = 'web';
    const result = await checkForAndApplyOTAUpdate();

    expect(result).toEqual({ isUpdateAvailable: false, isUpdatePending: false });
    expect(mockUpdates.checkForUpdateAsync).not.toHaveBeenCalled();
  });

  it('skips OTA checks when expo-updates is disabled', async () => {
    mockUpdates.isEnabled = false;
    const result = await checkForAndApplyOTAUpdate();

    expect(result).toEqual({ isUpdateAvailable: false, isUpdatePending: false });
    expect(mockUpdates.checkForUpdateAsync).not.toHaveBeenCalled();
  });

  it('fetches and reloads when a new update is available and autoReload is true', async () => {
    mockUpdates.checkForUpdateAsync.mockResolvedValue({ isAvailable: true });
    mockUpdates.fetchUpdateAsync.mockResolvedValue({ isNew: true });
    mockUpdates.reloadAsync.mockResolvedValue(undefined);

    const result = await checkForAndApplyOTAUpdate(true);

    expect(result).toEqual({ isUpdateAvailable: true, isUpdatePending: true });
    expect(mockUpdates.reloadAsync).toHaveBeenCalledTimes(1);
  });

  it('fetches without reloading when autoReload is false', async () => {
    mockUpdates.checkForUpdateAsync.mockResolvedValue({ isAvailable: true });
    mockUpdates.fetchUpdateAsync.mockResolvedValue({ isNew: true });

    const result = await checkForAndApplyOTAUpdate(false);

    expect(result).toEqual({ isUpdateAvailable: true, isUpdatePending: true });
    expect(mockUpdates.reloadAsync).not.toHaveBeenCalled();
  });

  it('returns an Error object if checkForUpdateAsync rejects', async () => {
    mockUpdates.checkForUpdateAsync.mockRejectedValue(new Error('Network offline'));

    const result = await checkForAndApplyOTAUpdate();

    expect(result.isUpdateAvailable).toBe(false);
    expect(result.isUpdatePending).toBe(false);
    expect(result.error).toBeInstanceOf(Error);
    expect(result.error?.message).toBe('Network offline');
  });

  it('reloadApp invokes Updates.reloadAsync on native only', async () => {
    await reloadApp();
    expect(mockUpdates.reloadAsync).toHaveBeenCalledTimes(1);

    mockPlatform.OS = 'web';
    await reloadApp();
    expect(mockUpdates.reloadAsync).toHaveBeenCalledTimes(1);
  });
});
