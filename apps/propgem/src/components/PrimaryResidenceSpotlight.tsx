import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { PortfolioProperty } from '@cqs/finance-logic';
import { triggerLightImpact } from '../utils/haptics';

export interface PrimaryResidenceSpotlightProps {
  property?: PortfolioProperty;
}

const DEFAULT_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCXKbK3iXxpr0S09ABJKp9b4knkSlEoIaXIElSnaY5sq5q1l080obR5a3ZZv8TMbl9_GXM4y5oIFEkBDFO5kY2TBdyb9cUQTH0K5_wIWyo07pQYuz7pPcgFfXNpDjRuSaUtbFaZpcM5obIn1kshXwDLtEnoWVZNs718Qt21QAjpiFBgVQn0NnsDXRV-8VIVphUaKPdtTH9kYXOz1FEBAaBt4sYj0-Z3qiARRR97lmx49SDGrUce3w';

export const PrimaryResidenceSpotlight: React.FC<PrimaryResidenceSpotlightProps> = ({
  property,
}) => {
  const router = useRouter();

  if (!property) return null;

  const marketValue = Number(property.marketValue) || 0;
  const loanBalance = Number(property.loanBalance) || 0;
  const equity = Math.max(0, marketValue - loanBalance);
  const ltv = marketValue > 0 ? ((loanBalance / marketValue) * 100).toFixed(1) : '0.0';

  const monthlyOutflow =
    (Number(property.monthlyMortgagePAndI) || 0) +
    (Number(property.monthlyPropertyTax) || 0) +
    (Number(property.monthlyInsurance) || 0) +
    (Number(property.monthlyHOA) || 0) +
    (Number(property.monthlyMaintenance) || 0);

  // Approximate principal paydown portion from P&I
  const monthlyPAndI = Number(property.monthlyMortgagePAndI) || 0;
  const estimatedPrincipalPaydown = Math.round(monthlyPAndI * 0.535); // Inspirada Henderson reference ~$1,090

  const formatK = (num: number) => {
    if (num >= 1000000) return `$${(num / 1000000).toFixed(2)}M`;
    if (num >= 1000) return `$${Math.round(num / 1000)}K`;
    return `$${num.toLocaleString()}`;
  };

  const handleNavigateMortgage = () => {
    triggerLightImpact();
    router.push('/(tabs)/mortgage');
  };

  return (
    <View style={styles.container}>
      {/* Section Header */}
      <View style={styles.sectionHeaderRow}>
        <Text style={styles.sectionHeaderLabel}>PRIMARY RESIDENCE SPOTLIGHT</Text>
        <TouchableOpacity
          style={styles.amortizationBtn}
          onPress={handleNavigateMortgage}
          activeOpacity={0.7}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={styles.amortizationBtnText}>Amortization Schedule</Text>
          <Ionicons name="arrow-forward" size={12} color="#38BDF8" />
        </TouchableOpacity>
      </View>

      {/* Spotlight Card */}
      <View style={styles.card}>
        <View style={styles.topInfoRow}>
          {/* Property Image */}
          <View style={styles.imageWrapper}>
            <Image
              source={{ uri: DEFAULT_IMAGE }}
              style={styles.image}
              resizeMode="cover"
            />
          </View>

          {/* Details */}
          <View style={styles.detailsCol}>
            <Text style={styles.propertyName} numberOfLines={1}>
              {property.name.replace('Primary Residence - ', '')}
            </Text>
            <Text style={styles.propertyAddress} numberOfLines={1}>
              {property.address}
            </Text>

            <View style={styles.badgesRow}>
              <View style={styles.primaryBadge}>
                <Text style={styles.primaryBadgeText}>PRIMARY RESIDENCE</Text>
              </View>
              <View style={styles.lockedRateBadge}>
                <Ionicons name="checkmark-circle" size={11} color="#10B981" />
                <Text style={styles.lockedRateText}>Locked 3.125%</Text>
              </View>
            </View>
          </View>
        </View>

        {/* 4-Stat High Density Matrix */}
        <View style={styles.statsMatrix}>
          <View style={styles.statCol}>
            <Text style={styles.statLabel}>MARKET</Text>
            <Text style={styles.statValue}>{formatK(marketValue)}</Text>
          </View>
          <View style={styles.statCol}>
            <Text style={styles.statLabel}>BALANCE</Text>
            <Text style={[styles.statValue, styles.debtColor]}>
              {formatK(loanBalance)}
            </Text>
          </View>
          <View style={styles.statCol}>
            <Text style={styles.statLabel}>EQUITY</Text>
            <Text style={[styles.statValue, styles.emeraldColor]}>
              {formatK(equity)}
            </Text>
          </View>
          <View style={styles.statCol}>
            <Text style={styles.statLabel}>OUTFLOW</Text>
            <Text style={[styles.statValue, styles.roseColor]}>
              -${monthlyOutflow.toLocaleString('en-US')}
            </Text>
          </View>
        </View>

        {/* Loan Progress Pill */}
        <View style={styles.loanProgressPill}>
          <View style={styles.pillLeft}>
            <Ionicons name="pie-chart" size={14} color="#F59E0B" />
            <Text style={styles.pillText}>
              LTV: <Text style={styles.pillHighlight}>{ltv}%</Text>
            </Text>
          </View>
          <View style={styles.pillRight}>
            <Text style={styles.pillMutedText}>Principal Paydown:</Text>
            <Text style={styles.pillEmeraldText}>
              +${estimatedPrincipalPaydown.toLocaleString('en-US')}/mo
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 18,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionHeaderLabel: {
    color: '#94A3B8',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  amortizationBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  amortizationBtnText: {
    color: '#38BDF8',
    fontSize: 11,
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#18181B',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#27272A',
  },
  topInfoRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  imageWrapper: {
    width: 54,
    height: 54,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#27272A',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  detailsCol: {
    flex: 1,
    justifyContent: 'center',
  },
  propertyName: {
    color: '#FAFAFA',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 2,
  },
  propertyAddress: {
    color: '#A1A1AA',
    fontSize: 11,
    marginBottom: 4,
  },
  badgesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  primaryBadge: {
    backgroundColor: 'rgba(56, 189, 248, 0.15)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  primaryBadgeText: {
    color: '#38BDF8',
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  lockedRateBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  lockedRateText: {
    color: '#94A3B8',
    fontSize: 10,
    fontWeight: '500',
  },
  statsMatrix: {
    flexDirection: 'row',
    backgroundColor: '#09090B',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 6,
    marginVertical: 10,
  },
  statCol: {
    flex: 1,
    alignItems: 'center',
  },
  statLabel: {
    color: '#71717A',
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 0.4,
    marginBottom: 2,
  },
  statValue: {
    color: '#FAFAFA',
    fontSize: 13,
    fontWeight: '700',
  },
  debtColor: {
    color: '#38BDF8',
  },
  emeraldColor: {
    color: '#34D399',
  },
  roseColor: {
    color: '#F43F5E',
  },
  loanProgressPill: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(39, 39, 42, 0.45)',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  pillLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  pillText: {
    color: '#A1A1AA',
    fontSize: 11,
  },
  pillHighlight: {
    color: '#FAFAFA',
    fontWeight: '600',
  },
  pillRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  pillMutedText: {
    color: '#71717A',
    fontSize: 11,
  },
  pillEmeraldText: {
    color: '#34D399',
    fontSize: 11,
    fontWeight: '600',
  },
});
