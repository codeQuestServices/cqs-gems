import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { PortfolioProperty } from '@cqs/finance-logic';

interface PropertyCardProps {
  property: PortfolioProperty;
  onDelete?: (id: string) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  if (!property) return null;

  const marketValue = Number(property.marketValue) || 0;
  const loanBalance = Number(property.loanBalance) || 0;
  const monthlyMortgagePAndI = Number(property.monthlyMortgagePAndI) || 0;
  const monthlyPropertyTax = Number(property.monthlyPropertyTax) || 0;
  const monthlyInsurance = Number(property.monthlyInsurance) || 0;
  const monthlyHOA = Number(property.monthlyHOA) || 0;
  const monthlyMaintenance = Number(property.monthlyMaintenance) || 0;
  const monthlyRentIncome = Number(property.monthlyRentIncome) || 0;

  const equityNet = Math.max(0, marketValue - loanBalance);
  const equityPercent = marketValue > 0 ? Math.round((equityNet / marketValue) * 100) : 0;

  const totalMonthlyExpenses =
    monthlyMortgagePAndI +
    monthlyPropertyTax +
    monthlyInsurance +
    monthlyHOA +
    monthlyMaintenance;

  const netCashFlow = monthlyRentIncome - totalMonthlyExpenses;
  const isPrimary = property.propertyType === 'PRIMARY';
  const isPositiveCashFlow = netCashFlow >= 0;

  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.headerRow}>
        <View style={styles.titleCol}>
          <Text style={styles.nameText}>{property.name || 'Untitled Property'}</Text>
          <Text style={styles.addressText}>{property.address || 'Unspecified Address'}</Text>
        </View>
        <View
          style={[
            styles.typeBadge,
            isPrimary ? styles.primaryBadge : styles.rentalBadge,
          ]}
        >
          <Text
            style={isPrimary ? styles.primaryBadgeText : styles.rentalBadgeText}
          >
            {isPrimary ? 'LIVE IN' : 'RENTAL'}
          </Text>
        </View>
      </View>

      {/* 2x2 Valuation Grid */}
      <View style={styles.statsGrid}>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Market Value</Text>
          <Text style={styles.statValue}>${marketValue.toLocaleString()}</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Loan Balance</Text>
          <Text style={styles.statValue}>${loanBalance.toLocaleString()}</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Equity Net</Text>
          <Text style={styles.statValueGold}>
            ${equityNet.toLocaleString()} ({equityPercent}%)
          </Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Mortgage P&I</Text>
          <Text style={styles.statValue}>${monthlyMortgagePAndI.toLocaleString()}/mo</Text>
        </View>
      </View>

      {/* Cash Flow Summary Footer */}
      <View style={styles.cashFlowBanner}>
        {isPrimary ? (
          <>
            <View>
              <Text style={styles.bannerSubLabel}>Owner Monthly Outflow</Text>
              <Text style={styles.bannerNegativeValue}>-${totalMonthlyExpenses.toLocaleString()}/mo</Text>
            </View>
            <View style={styles.rightBannerCol}>
              <Text style={styles.bannerSubLabel}>Net Cash Flow</Text>
              <Text style={styles.bannerNegativeValue}>-${totalMonthlyExpenses.toLocaleString()}/mo</Text>
            </View>
          </>
        ) : (
          <>
            <View>
              <Text style={styles.bannerSubLabel}>Monthly Rent Income</Text>
              <Text style={styles.bannerPositiveValue}>+${monthlyRentIncome.toLocaleString()}/mo</Text>
            </View>
            <View style={styles.rightBannerCol}>
              <Text style={styles.bannerSubLabel}>Net Cash Flow</Text>
              <Text
                style={[
                  styles.bannerValue,
                  { color: isPositiveCashFlow ? '#4ADE80' : '#F87171' },
                ]}
              >
                {isPositiveCashFlow ? '+' : ''}${netCashFlow.toLocaleString()}/mo
              </Text>
            </View>
          </>
        )}
      </View>

      {/* Metadata Footnote */}
      <View style={styles.footerInfoRow}>
        <Text style={styles.footerDate}>
          Purchased: {property.purchaseDate || 'N/A'} • Financed: {property.financedDate || 'N/A'}
        </Text>
        {property.tenantName ? (
          <Text style={styles.tenantText}>Tenant: {property.tenantName}</Text>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#18181B',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#27272A',
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  titleCol: {
    flex: 1,
    paddingRight: 8,
  },
  nameText: {
    color: '#FAFAFA',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 3,
  },
  addressText: {
    color: '#A1A1AA',
    fontSize: 12,
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  primaryBadge: {
    backgroundColor: 'rgba(56, 189, 248, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.4)',
  },
  primaryBadgeText: {
    color: '#38BDF8',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  rentalBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.4)',
  },
  rentalBadgeText: {
    color: '#34D399',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: '#09090B',
    borderRadius: 12,
    padding: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#27272A',
  },
  statBox: {
    width: '50%',
    paddingVertical: 6,
    paddingHorizontal: 6,
  },
  statLabel: {
    color: '#71717A',
    fontSize: 11,
    fontWeight: '500',
    marginBottom: 2,
  },
  statValue: {
    color: '#FAFAFA',
    fontSize: 14,
    fontWeight: '700',
  },
  statValueGold: {
    color: '#FBBF24',
    fontSize: 14,
    fontWeight: '700',
  },
  cashFlowBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#09090B',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#27272A',
  },
  rightBannerCol: {
    alignItems: 'flex-end',
  },
  bannerSubLabel: {
    color: '#71717A',
    fontSize: 10,
    fontWeight: '600',
    marginBottom: 2,
  },
  bannerPositiveValue: {
    color: '#34D399',
    fontSize: 13,
    fontWeight: '700',
  },
  bannerNegativeValue: {
    color: '#F87171',
    fontSize: 13,
    fontWeight: '700',
  },
  bannerValue: {
    fontSize: 13,
    fontWeight: '700',
  },
  footerInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 4,
  },
  footerDate: {
    color: '#71717A',
    fontSize: 10,
  },
  tenantText: {
    color: '#A1A1AA',
    fontSize: 10,
    fontWeight: '600',
  },
});
