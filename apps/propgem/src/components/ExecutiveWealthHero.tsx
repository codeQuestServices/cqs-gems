import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PortfolioSummary } from '@cqs/finance-logic';

export interface ExecutiveWealthHeroProps {
  summary: PortfolioSummary;
  totalPropertiesCount: number;
}

export const ExecutiveWealthHero: React.FC<ExecutiveWealthHeroProps> = ({
  summary,
  totalPropertiesCount = 0,
}) => {
  const safeSummary = summary || {
    netRealEstateEquity: 0,
    equitySharePercent: 0,
    blendedLTV: 0,
    totalMortgageDebt: 0,
    totalAssetValue: 0,
    netMonthlyCashFlow: 0,
    portfolioCapRate: 0,
    annualizedNOI: 0,
  };

  const netEquity = Number(safeSummary.netRealEstateEquity) || 0;
  const equityShare = Math.min(100, Math.max(0, Number(safeSummary.equitySharePercent) || 0));
  const blendedLtv = Math.min(100, Math.max(0, Number(safeSummary.blendedLTV) || 0));
  const totalDebt = Number(safeSummary.totalMortgageDebt) || 0;
  const totalAsset = Number(safeSummary.totalAssetValue) || 0;
  const netMonthly = Number(safeSummary.netMonthlyCashFlow) || 0;
  const capRate = Number(safeSummary.portfolioCapRate) || 0;
  const count = Number(totalPropertiesCount) || 0;

  const isPositiveCashFlow = netMonthly >= 0;

  return (
    <View style={styles.card}>
      {/* Ambient background glow accent */}
      <View style={styles.glowSpot} pointerEvents="none" />

      {/* Top Header Row */}
      <View style={styles.headerRow}>
        <View style={styles.headerLeft}>
          <View style={styles.livePulseDot} />
          <Text style={styles.headerLabel}>CONSOLIDATED NET EQUITY</Text>
        </View>
        <View style={styles.shareBadge}>
          <Ionicons name="trending-up" size={12} color="#34D399" />
          <Text style={styles.shareBadgeText}>{equityShare}% Share</Text>
        </View>
      </View>

      {/* Main Hero Figure */}
      <View style={styles.heroFigureRow}>
        <Text style={styles.heroFigure}>
          ${netEquity.toLocaleString('en-US')}
        </Text>
        <Text style={styles.currencyCode}>USD</Text>
      </View>

      <Text style={styles.heroCaption}>
        Real-time asset equity buffer across {count} active Nevada {count === 1 ? 'holding' : 'holdings'}.
      </Text>

      {/* Visual LTV Safety Gauge Bar */}
      <View style={styles.gaugeContainer}>
        <View style={styles.gaugeLabelRow}>
          <Text style={styles.gaugeTitle}>LTV SAFETY GAUGE</Text>
          <Text style={styles.gaugeValue}>
            {blendedLtv}% Debt / {equityShare}% Buffer
          </Text>
        </View>
        <View style={styles.gaugeTrack}>
          <View
            style={[
              styles.gaugeSegmentEquity,
              { width: `${equityShare}%` },
            ]}
          />
          <View
            style={[
              styles.gaugeSegmentDebt,
              { width: `${blendedLtv}%` },
            ]}
          />
        </View>
      </View>

      {/* Micro Secondary Summary Metrics Matrix */}
      <View style={styles.microMatrix}>
        <View style={styles.matrixRow}>
          {/* Gross Real Estate */}
          <View style={styles.matrixCell}>
            <Text style={styles.microLabel}>GROSS REAL ESTATE</Text>
            <Text style={styles.microValue}>
              ${totalAsset.toLocaleString('en-US')}
            </Text>
            <Text style={styles.microSub}>
              {count} Secured {count === 1 ? 'Parcel' : 'Parcels'}
            </Text>
          </View>

          {/* Debt Balance */}
          <View style={styles.matrixCell}>
            <Text style={styles.microLabel}>DEBT BALANCE</Text>
            <Text style={[styles.microValue, styles.debtValue]}>
              ${totalDebt.toLocaleString('en-US')}
            </Text>
            <Text style={styles.microSub}>Avg Rate: 4.82%</Text>
          </View>
        </View>

        <View style={[styles.matrixRow, { marginTop: 8 }]}>
          {/* Net Cash Flow / Outflow */}
          <View style={styles.matrixCell}>
            <Text style={styles.microLabel}>
              {isPositiveCashFlow ? 'NET CASH FLOW' : 'NET CASH OUTFLOW'}
            </Text>
            <Text
              style={[
                styles.microValue,
                isPositiveCashFlow ? styles.emeraldValue : styles.roseValue,
              ]}
            >
              {isPositiveCashFlow ? '+' : '-'}${Math.abs(netMonthly).toLocaleString('en-US')}
              <Text style={styles.microPerMonth}>/mo</Text>
            </Text>
            <Text
              style={[
                styles.microSub,
                isPositiveCashFlow ? styles.emeraldSub : styles.roseSub,
              ]}
            >
              {isPositiveCashFlow ? 'Positive Rental Yield' : 'Primary + Vacancy drag'}
            </Text>
          </View>

          {/* Portfolio Cap Rate */}
          <View style={styles.matrixCell}>
            <Text style={styles.microLabel}>PORTFOLIO CAP RATE</Text>
            <Text style={styles.microValue}>{capRate}%</Text>
            <Text style={[styles.microSub, styles.emeraldSub]}>Yield on Cost</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#0F172A',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    position: 'relative',
    overflow: 'hidden',
  },
  glowSpot: {
    position: 'absolute',
    right: -30,
    top: -30,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(56, 189, 248, 0.12)',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  livePulseDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#38BDF8',
  },
  headerLabel: {
    color: '#38BDF8',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  shareBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    gap: 4,
  },
  shareBadgeText: {
    color: '#34D399',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  heroFigureRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
    marginTop: 2,
  },
  heroFigure: {
    color: '#FAFAFA',
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  currencyCode: {
    color: '#94A3B8',
    fontSize: 13,
    fontWeight: '500',
  },
  heroCaption: {
    color: '#64748B',
    fontSize: 12,
    lineHeight: 16,
    marginTop: 3,
    marginBottom: 14,
  },
  gaugeContainer: {
    marginBottom: 14,
  },
  gaugeLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  gaugeTitle: {
    color: '#94A3B8',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  gaugeValue: {
    color: '#34D399',
    fontSize: 11,
    fontWeight: '600',
  },
  gaugeTrack: {
    height: 7,
    borderRadius: 4,
    backgroundColor: '#09090B',
    flexDirection: 'row',
    overflow: 'hidden',
  },
  gaugeSegmentEquity: {
    height: '100%',
    backgroundColor: '#10B981',
  },
  gaugeSegmentDebt: {
    height: '100%',
    backgroundColor: '#3B82F6',
  },
  microMatrix: {
    backgroundColor: 'rgba(9, 9, 11, 0.65)',
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  matrixRow: {
    flexDirection: 'row',
    gap: 8,
  },
  matrixCell: {
    flex: 1,
    backgroundColor: 'rgba(24, 24, 27, 0.5)',
    borderRadius: 8,
    padding: 8,
  },
  microLabel: {
    color: '#71717A',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.4,
    marginBottom: 2,
  },
  microValue: {
    color: '#FAFAFA',
    fontSize: 15,
    fontWeight: '700',
  },
  debtValue: {
    color: '#38BDF8',
  },
  emeraldValue: {
    color: '#34D399',
  },
  roseValue: {
    color: '#F43F5E',
  },
  microPerMonth: {
    fontSize: 10,
    fontWeight: '400',
  },
  microSub: {
    color: '#94A3B8',
    fontSize: 10,
    marginTop: 2,
  },
  emeraldSub: {
    color: '#34D399',
  },
  roseSub: {
    color: '#EF4444',
  },
});
