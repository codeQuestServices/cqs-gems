import React, { createContext, useContext, useState, useMemo, useCallback, useEffect, useRef } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  PortfolioProperty,
  PortfolioSummary,
  calculatePortfolioSummary,
  defaultPortfolioProperties,
} from '@cqs/finance-logic';

export type PortfolioFilter = 'ALL' | 'PRIMARY' | 'RENTAL';

interface PortfolioContextType {
  properties: PortfolioProperty[];
  filter: PortfolioFilter;
  setFilter: (filter: PortfolioFilter) => void;
  filteredProperties: PortfolioProperty[];
  summary: PortfolioSummary;
  addProperty: (property: Omit<PortfolioProperty, 'id'>) => void;
  deleteProperty: (id: string) => void;
  resetToDefaults: () => void;
}

const fallbackSummary: PortfolioSummary = {
  totalAssetValue: 0,
  totalMortgageDebt: 0,
  netRealEstateEquity: 0,
  equitySharePercent: 0,
  blendedLTV: 0,
  totalMonthlyIncome: 0,
  totalMonthlyExpenses: 0,
  netMonthlyCashFlow: 0,
  netAnnualCashFlow: 0,
  annualizedNOI: 0,
  portfolioCapRate: 0,
  breakdown: {
    rentIncome: 0,
    mortgagePAndI: 0,
    taxes: 0,
    insurance: 0,
    hoaAndMaintenance: 0,
    netCashFlow: 0,
  },
};


const STORAGE_KEY = 'propgem:portfolio:v1';

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [properties, setProperties] = useState<PortfolioProperty[]>(() => {
    try {
      return Array.isArray(defaultPortfolioProperties) ? defaultPortfolioProperties : [];
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState<PortfolioFilter>('ALL');
  const hydrated = useRef(false);

  // Restore saved portfolio on launch
  useEffect(() => {
    let cancelled = false;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (cancelled || !raw) return;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setProperties(parsed);
      })
      .catch((err) => {
        if (__DEV__) console.error('[PortfolioContext] Failed to load portfolio:', err);
      })
      .finally(() => {
        hydrated.current = true;
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Persist changes (only after initial hydration to avoid clobbering saved data)
  useEffect(() => {
    if (!hydrated.current) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(properties)).catch((err) => {
      if (__DEV__) console.error('[PortfolioContext] Failed to save portfolio:', err);
    });
  }, [properties]);

  const filteredProperties = useMemo(() => {
    try {
      const list = Array.isArray(properties) ? properties : [];
      if (filter === 'PRIMARY') {
        return list.filter((p) => p && p.propertyType === 'PRIMARY');
      }
      if (filter === 'RENTAL') {
        return list.filter((p) => p && p.propertyType === 'RENTAL');
      }
      return list;
    } catch {
      return [];
    }
  }, [properties, filter]);

  const summary = useMemo(() => {
    try {
      return calculatePortfolioSummary(filteredProperties);
    } catch (err) {
      if (__DEV__) {
        console.error('[PortfolioContext] Failed to calculate summary:', err);
      }
      return fallbackSummary;
    }
  }, [filteredProperties]);

  const addProperty = useCallback((newProp: Omit<PortfolioProperty, 'id'>) => {
    try {
      const sanitized: PortfolioProperty = {
        id: `prop-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        name: newProp.name?.trim() || 'Untitled Property',
        address: newProp.address?.trim() || 'Unspecified Address',
        propertyType: newProp.propertyType === 'PRIMARY' ? 'PRIMARY' : 'RENTAL',
        marketValue: Number(newProp.marketValue) || 0,
        loanBalance: Number(newProp.loanBalance) || 0,
        monthlyMortgagePAndI: Number(newProp.monthlyMortgagePAndI) || 0,
        monthlyPropertyTax: Number(newProp.monthlyPropertyTax) || 0,
        monthlyInsurance: Number(newProp.monthlyInsurance) || 0,
        monthlyHOA: Number(newProp.monthlyHOA) || 0,
        monthlyMaintenance: Number(newProp.monthlyMaintenance) || 0,
        monthlyRentIncome: Number(newProp.monthlyRentIncome) || 0,
        purchaseDate: newProp.purchaseDate || new Date().toISOString().split('T')[0],
        financedDate: newProp.financedDate || new Date().toISOString().split('T')[0],
        tenantName: newProp.tenantName?.trim() || undefined,
      };

      setProperties((prev) => {
        const safePrev = Array.isArray(prev) ? prev : [];
        return [...safePrev, sanitized];
      });
    } catch (err) {
      if (__DEV__) {
        console.error('[PortfolioContext] Failed to add property:', err);
      }
    }
  }, []);

  const deleteProperty = useCallback((id: string) => {
    try {
      setProperties((prev) => {
        if (!Array.isArray(prev)) return [];
        return prev.filter((p) => p && p.id !== id);
      });
    } catch (err) {
      if (__DEV__) {
        console.error('[PortfolioContext] Failed to delete property:', err);
      }
    }
  }, []);

  const resetToDefaults = useCallback(() => {
    try {
      setProperties(defaultPortfolioProperties);
    } catch {
      setProperties([]);
    }
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        properties: Array.isArray(properties) ? properties : [],
        filter,
        setFilter,
        filteredProperties,
        summary,
        addProperty,
        deleteProperty,
        resetToDefaults,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
}

