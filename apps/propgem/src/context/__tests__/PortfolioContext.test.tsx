import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import { defaultPortfolioProperties, PortfolioProperty } from '@cqs/finance-logic';
import { PortfolioProvider, usePortfolio } from '../PortfolioContext';

const mockStorage = new Map<string, string>();

jest.mock('@react-native-async-storage/async-storage', () => ({
  __esModule: true,
  default: {
    getItem: jest.fn(async (key: string) => mockStorage.get(key) ?? null),
    setItem: jest.fn(async (key: string, value: string) => {
      mockStorage.set(key, value);
    }),
    removeItem: jest.fn(async (key: string) => {
      mockStorage.delete(key);
    }),
  },
}));

import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'propgem:portfolio:v1';

// React 19 requires IS_REACT_ACT_ENVIRONMENT to silence act() environment warnings
(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;

function renderPortfolioHook() {
  let latest!: ReturnType<typeof usePortfolio>;
  function Harness() {
    latest = usePortfolio();
    return null;
  }

  let renderer!: TestRenderer.ReactTestRenderer;
  act(() => {
    renderer = TestRenderer.create(
      <PortfolioProvider>
        <Harness />
      </PortfolioProvider>
    );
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

describe('PortfolioContext', () => {
  beforeEach(() => {
    mockStorage.clear();
    jest.clearAllMocks();
  });

  it('initializes with default portfolio when AsyncStorage is empty', async () => {
    const hook = renderPortfolioHook();
    await act(async () => {
      await Promise.resolve();
    });

    expect(hook.current.properties).toHaveLength(defaultPortfolioProperties.length);
    expect(hook.current.filter).toBe('ALL');
    expect(hook.current.summary.totalAssetValue).toBeGreaterThan(0);
    hook.unmount();
  });

  it('hydrates saved properties from AsyncStorage on mount', async () => {
    const saved: PortfolioProperty[] = [
      {
        id: 'saved-1',
        name: 'Saved Duplex',
        address: '100 Main St',
        propertyType: 'RENTAL',
        marketValue: 500000,
        loanBalance: 300000,
        monthlyMortgagePAndI: 1800,
        monthlyPropertyTax: 400,
        monthlyInsurance: 120,
        monthlyHOA: 0,
        monthlyMaintenance: 200,
        monthlyRentIncome: 3200,
        purchaseDate: '2024-01-15',
        financedDate: '2024-01-15',
      },
    ];
    mockStorage.set(STORAGE_KEY, JSON.stringify(saved));

    const hook = renderPortfolioHook();
    await act(async () => {
      await Promise.resolve();
    });

    expect(hook.current.properties).toEqual(saved);
    expect(hook.current.summary.totalAssetValue).toBe(500000);
    expect(hook.current.summary.netRealEstateEquity).toBe(200000);
    hook.unmount();
  });

  it('persists added and deleted properties to AsyncStorage', async () => {
    const hook = renderPortfolioHook();
    await act(async () => {
      await Promise.resolve();
    });

    const initialCount = hook.current.properties.length;

    act(() => {
      hook.current.addProperty({
        name: '  Beach Condo  ',
        address: '200 Ocean Ave',
        propertyType: 'RENTAL',
        marketValue: 400000,
        loanBalance: 250000,
        monthlyMortgagePAndI: 1500,
        monthlyPropertyTax: 300,
        monthlyInsurance: 100,
        monthlyHOA: 250,
        monthlyMaintenance: 100,
        monthlyRentIncome: 2800,
        purchaseDate: '2025-05-01',
        financedDate: '2025-05-01',
      });
    });

    expect(hook.current.properties).toHaveLength(initialCount + 1);
    const added = hook.current.properties[hook.current.properties.length - 1];
    expect(added.name).toBe('Beach Condo');
    expect(AsyncStorage.setItem).toHaveBeenCalledWith(
      STORAGE_KEY,
      expect.stringContaining('Beach Condo')
    );

    act(() => {
      hook.current.deleteProperty(added.id);
    });

    expect(hook.current.properties).toHaveLength(initialCount);
    const persisted = JSON.parse(mockStorage.get(STORAGE_KEY) || '[]');
    expect(persisted).toHaveLength(initialCount);
    hook.unmount();
  });

  it('filters properties by PRIMARY and RENTAL and resets to defaults', async () => {
    const hook = renderPortfolioHook();
    await act(async () => {
      await Promise.resolve();
    });

    act(() => {
      hook.current.setFilter('PRIMARY');
    });
    expect(hook.current.filteredProperties.every((p) => p.propertyType === 'PRIMARY')).toBe(true);

    act(() => {
      hook.current.setFilter('RENTAL');
    });
    expect(hook.current.filteredProperties.every((p) => p.propertyType === 'RENTAL')).toBe(true);

    act(() => {
      hook.current.deleteProperty(hook.current.properties[0].id);
    });
    expect(hook.current.properties).toHaveLength(defaultPortfolioProperties.length - 1);

    act(() => {
      hook.current.resetToDefaults();
    });
    expect(hook.current.properties).toHaveLength(defaultPortfolioProperties.length);
    hook.unmount();
  });

  it('falls back to defaults gracefully when AsyncStorage contains invalid JSON', async () => {
    mockStorage.set(STORAGE_KEY, '{not-valid-json');

    const hook = renderPortfolioHook();
    await act(async () => {
      await Promise.resolve();
    });

    expect(hook.current.properties).toHaveLength(defaultPortfolioProperties.length);
    hook.unmount();
  });
});
