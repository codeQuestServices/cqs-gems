import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PortfolioProperty } from '@cqs/finance-logic';
import { triggerLightImpact } from '../utils/haptics';

export interface StreamlinedPropertyRowProps {
  property: PortfolioProperty;
  onPress?: (property: PortfolioProperty) => void;
}

const PROPERTY_IMAGES: Record<string, string> = {
  'prop-1':
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDL68PaZFg8ulCstbB9bRsTe53OtNIEVAbjW_uEh5EgMGKJz4M6NkfZKACMgGcWnvf0LsBI6ozmOaIrAyhK-gzdfXEJPsv-v56qsUP7bgtx4VXeFnJ9Mr3lna1b7ndM1iWIu2uYue-LY7Ka_SlQLrwRAIIQDTcWpYlEMdj6UeNh1qPFlbJnZbG9LwLeRwBSPRP_9aMsxbwWiPh5VnVGyP9biEMzFUSaK0-FcIKmqfV-FTNrZi_B-g',
  'prop-2':
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDfxH9yxHtGBAr0EsLPwVJmYZYkok7C4gncIy0mLZN7A8mRIqvmubsv-kukyCQYhBYM-KLjCLysCBqOAtLJhzQvTf6erH6lV5LVeU3i_Y597zV9I-U-PyGcQQ3F8bVWnvg-bNVr4OWU689KVc9wUSAPl_ig0_gEOOWusrjHVWRRpKBT73nq7r7gEeb0RgAy6WIvlLhKcPMvB7QrhJfoitWWWm5pxRZ9SAP9O35RA9YkEcm3sYprQw',
  'prop-3':
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB0B0FRC_PK0pUh_WrGKVMhkb2aGkVCSwfLNuQyQ4Zw9Mn7uQRIc40IL1dkWPvRphaRb6Mh-sepcL7GqCj-kasAQPonWSmOhiKrovmlJfbghkmOtXRnuz6bE4TAmBYxDeJRnehI3eeXeyfMt1RP8Nf6Lx4_IUXC1lohoiqWHH0qmrFNypj49L8ZrrAP84379IYY1xTxbfJMmrPM7qU_I3lRbs__KyI8eSf6-25b5HX6EpfJYsjr6g',
};

const DEFAULT_THUMBNAIL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDfxH9yxHtGBAr0EsLPwVJmYZYkok7C4gncIy0mLZN7A8mRIqvmubsv-kukyCQYhBYM-KLjCLysCBqOAtLJhzQvTf6erH6lV5LVeU3i_Y597zV9I-U-PyGcQQ3F8bVWnvg-bNVr4OWU689KVc9wUSAPl_ig0_gEOOWusrjHVWRRpKBT73nq7r7gEeb0RgAy6WIvlLhKcPMvB7QrhJfoitWWWm5pxRZ9SAP9O35RA9YkEcm3sYprQw';

export const StreamlinedPropertyRow: React.FC<StreamlinedPropertyRowProps> = ({
  property,
  onPress,
}) => {
  if (!property) return null;

  const isPrimary = property.propertyType === 'PRIMARY';
  const marketValue = Number(property.marketValue) || 0;
  const rentIncome = Number(property.monthlyRentIncome) || 0;

  const totalMonthlyExpenses =
    (Number(property.monthlyMortgagePAndI) || 0) +
    (Number(property.monthlyPropertyTax) || 0) +
    (Number(property.monthlyInsurance) || 0) +
    (Number(property.monthlyHOA) || 0) +
    (Number(property.monthlyMaintenance) || 0);

  const netCashFlow = isPrimary ? -totalMonthlyExpenses : rentIncome - totalMonthlyExpenses;
  const isPositiveFlow = netCashFlow >= 0;

  // Approximate gross rental yield
  const yieldPercent =
    !isPrimary && marketValue > 0
      ? (((rentIncome * 12) / marketValue) * 100).toFixed(1)
      : null;

  const formatK = (val: number) => {
    if (val >= 1000000) return `$${(val / 1000000).toFixed(2)}M`;
    if (val >= 1000) return `$${Math.round(val / 1000)}K`;
    return `$${val.toLocaleString('en-US')}`;
  };

  const imageUri = PROPERTY_IMAGES[property.id] || DEFAULT_THUMBNAIL;

  const handlePress = () => {
    triggerLightImpact();
    if (onPress) onPress(property);
  };

  return (
    <TouchableOpacity
      style={styles.rowContainer}
      onPress={handlePress}
      activeOpacity={0.7}
    >
      <View style={styles.leftCol}>
        {/* Thumbnail with corner badge */}
        <View style={styles.thumbnailWrapper}>
          <Image
            source={{ uri: imageUri }}
            style={styles.thumbnail}
            resizeMode="cover"
          />
          <View
            style={[
              styles.cornerDot,
              isPrimary ? styles.cornerDotPrimary : styles.cornerDotRental,
            ]}
          />
        </View>

        {/* Title & Info */}
        <View style={styles.textCol}>
          <View style={styles.titleRow}>
            <Text style={styles.nameText} numberOfLines={1}>
              {property.name.replace('Primary Residence - ', '')}
            </Text>
            <View
              style={[
                styles.typePill,
                isPrimary ? styles.typePillPrimary : styles.typePillRental,
              ]}
            >
              <Text
                style={[
                  styles.typePillText,
                  isPrimary ? styles.typePillTextPrimary : styles.typePillTextRental,
                ]}
              >
                {isPrimary ? 'PRIMARY' : 'RENTAL'}
              </Text>
            </View>
          </View>

          <Text style={styles.addressText} numberOfLines={1}>
            {property.address}
          </Text>

          <View style={styles.subStatsRow}>
            {isPrimary ? (
              <>
                <Text style={styles.subStatText}>Owner Occupied</Text>
                <Text style={styles.bullet}>•</Text>
                <Text style={styles.subStatText}>
                  Val: <Text style={styles.subStatHighlight}>{formatK(marketValue)}</Text>
                </Text>
              </>
            ) : (
              <>
                <Text style={styles.subStatText}>
                  Rent: <Text style={styles.subStatHighlight}>${rentIncome.toLocaleString('en-US')}/mo</Text>
                </Text>
                <Text style={styles.bullet}>•</Text>
                <Text style={styles.subStatText}>
                  Val: <Text style={styles.subStatHighlight}>{formatK(marketValue)}</Text>
                </Text>
              </>
            )}
          </View>
        </View>
      </View>

      {/* Right Col: Cash Flow & Chevron */}
      <View style={styles.rightCol}>
        <View style={styles.metricStack}>
          <View
            style={[
              styles.cashFlowPill,
              isPrimary
                ? styles.cashFlowPillPrimary
                : isPositiveFlow
                ? styles.cashFlowPillPositive
                : styles.cashFlowPillNegative,
            ]}
          >
            <Text
              style={[
                styles.cashFlowText,
                isPrimary
                  ? styles.cashFlowTextPrimary
                  : isPositiveFlow
                  ? styles.cashFlowTextPositive
                  : styles.cashFlowTextNegative,
              ]}
            >
              {isPositiveFlow ? '+' : '-'}${Math.abs(Math.round(netCashFlow)).toLocaleString('en-US')}
              <Text style={styles.perMoText}>/mo</Text>
            </Text>
          </View>

          <Text style={styles.yieldSubText}>
            {isPrimary ? 'P&I + Tax' : `Yield: ${yieldPercent}%`}
          </Text>
        </View>

        <Ionicons name="chevron-forward" size={16} color="#52525B" />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  rowContainer: {
    backgroundColor: '#18181B',
    borderRadius: 14,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#27272A',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leftCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
    paddingRight: 8,
  },
  thumbnailWrapper: {
    width: 44,
    height: 44,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#27272A',
    position: 'relative',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  cornerDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 8,
    height: 8,
    borderTopLeftRadius: 3,
  },
  cornerDotPrimary: {
    backgroundColor: '#38BDF8',
  },
  cornerDotRental: {
    backgroundColor: '#10B981',
  },
  textCol: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 2,
  },
  nameText: {
    color: '#FAFAFA',
    fontSize: 14,
    fontWeight: '600',
    flexShrink: 1,
  },
  typePill: {
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
  },
  typePillPrimary: {
    backgroundColor: 'rgba(56, 189, 248, 0.15)',
  },
  typePillRental: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
  },
  typePillText: {
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  typePillTextPrimary: {
    color: '#38BDF8',
  },
  typePillTextRental: {
    color: '#34D399',
  },
  addressText: {
    color: '#A1A1AA',
    fontSize: 11,
    marginBottom: 3,
  },
  subStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  subStatText: {
    color: '#94A3B8',
    fontSize: 11,
  },
  subStatHighlight: {
    color: '#FAFAFA',
    fontWeight: '600',
  },
  bullet: {
    color: '#52525B',
    fontSize: 10,
  },
  rightCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  metricStack: {
    alignItems: 'flex-end',
  },
  cashFlowPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  cashFlowPillPositive: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
  },
  cashFlowPillNegative: {
    backgroundColor: 'rgba(244, 63, 94, 0.15)',
  },
  cashFlowPillPrimary: {
    backgroundColor: '#27272A',
  },
  cashFlowText: {
    fontSize: 12,
    fontWeight: '700',
  },
  cashFlowTextPositive: {
    color: '#34D399',
  },
  cashFlowTextNegative: {
    color: '#F43F5E',
  },
  cashFlowTextPrimary: {
    color: '#D4D4D8',
  },
  perMoText: {
    fontSize: 9,
    fontWeight: '400',
  },
  yieldSubText: {
    color: '#71717A',
    fontSize: 10,
    marginTop: 2,
  },
});
