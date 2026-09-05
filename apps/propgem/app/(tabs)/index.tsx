import React, { useState, useMemo } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Link, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { calculateMortgage, calculateLTV, PortfolioProperty } from '@cqs/finance-logic';
import { usePortfolio } from '../../src/context/PortfolioContext';
import { useSafeInsets } from '../../src/hooks/useSafeInsets';
import { ExecutiveWealthHero } from '../../src/components/ExecutiveWealthHero';
import { PrimaryResidenceSpotlight } from '../../src/components/PrimaryResidenceSpotlight';
import { StreamlinedPropertyRow } from '../../src/components/StreamlinedPropertyRow';
import { AnalyticalInsightCard } from '../../src/components/AnalyticalInsightCard';
import { SliderInput } from '../../src/components/SliderInput';
import { StackedOutflowBar } from '../../src/components/StackedOutflowBar';
import { PmiIndicator } from '../../src/components/PmiIndicator';
import { CollapsibleSection } from '../../src/components/CollapsibleSection';
import { triggerLightImpact, triggerSelectionHaptic } from '../../src/utils/haptics';

type SortOption = 'Equity' | 'Value' | 'Cash Flow';

export default function ExecutivePortfolioScreen() {
  const router = useRouter();
  const { screenBottomPadding } = useSafeInsets();
  const {
    properties,
    filter,
    setFilter,
    filteredProperties,
    summary,
  } = usePortfolio();

  // Sorting state
  const [sortBy, setSortBy] = useState<SortOption>('Equity');

  // Homeowner Calculator State (Preserved in Collapsible Section)
  const [homePrice, setHomePrice] = useState(450000);
  const [downPayment, setDownPayment] = useState(90000);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTerm, setLoanTerm] = useState(30);
  const [propertyTax, setPropertyTax] = useState(4200);
  const [insurance, setInsurance] = useState(1200);
  const [hoa, setHoa] = useState(150);

  // Quick Down Payment Chips
  const setDownPaymentPercent = (percent: number) => {
    triggerLightImpact();
    const calculated = Math.round((homePrice * percent) / 100);
    setDownPayment(calculated);
  };

  const handleTermChange = (term: number) => {
    triggerLightImpact();
    setLoanTerm(term);
  };

  // Perform Calculation via @cqs/finance-logic
  const mortgageResult = useMemo(() => {
    return calculateMortgage({
      homePrice,
      downPayment,
      annualInterestRate: interestRate,
      loanTermYears: loanTerm,
      annualPropertyTax: propertyTax,
      annualHomeownersInsurance: insurance,
      monthlyHOA: hoa,
    });
  }, [homePrice, downPayment, interestRate, loanTerm, propertyTax, insurance, hoa]);

  const ltvResult = useMemo(() => {
    return calculateLTV({
      loanAmount: mortgageResult.loanAmount,
      appraisedValue: homePrice,
    });
  }, [mortgageResult.loanAmount, homePrice]);

  const totalWithPmi = mortgageResult.totalMonthlyPayment + (ltvResult.requiresPMI ? ltvResult.estimatedMonthlyPMI : 0);
  const monthlyEscrowTotal = mortgageResult.monthlyPropertyTax + mortgageResult.monthlyInsurance + mortgageResult.monthlyHOA;

  const primaryCount = properties.filter((p) => p.propertyType === 'PRIMARY').length;
  const rentalCount = properties.filter((p) => p.propertyType === 'RENTAL').length;

  // Primary Residence Spotlight item
  const primaryResidence = useMemo(() => {
    return properties.find((p) => p.propertyType === 'PRIMARY') || properties[0];
  }, [properties]);

  // Sorted list of properties
  const sortedProperties = useMemo(() => {
    const list = [...filteredProperties];
    if (sortBy === 'Equity') {
      return list.sort((a, b) => {
        const eqA = (Number(a.marketValue) || 0) - (Number(a.loanBalance) || 0);
        const eqB = (Number(b.marketValue) || 0) - (Number(b.loanBalance) || 0);
        return eqB - eqA;
      });
    }
    if (sortBy === 'Value') {
      return list.sort((a, b) => (Number(b.marketValue) || 0) - (Number(a.marketValue) || 0));
    }
    if (sortBy === 'Cash Flow') {
      return list.sort((a, b) => {
        const flowA = (Number(a.monthlyRentIncome) || 0) - (Number(a.monthlyMortgagePAndI) || 0);
        const flowB = (Number(b.monthlyRentIncome) || 0) - (Number(b.monthlyMortgagePAndI) || 0);
        return flowB - flowA;
      });
    }
    return list;
  }, [filteredProperties, sortBy]);

  const cycleSort = () => {
    triggerSelectionHaptic();
    if (sortBy === 'Equity') setSortBy('Value');
    else if (sortBy === 'Value') setSortBy('Cash Flow');
    else setSortBy('Equity');
  };

  const handlePropertyPress = (property: PortfolioProperty) => {
    if (property.propertyType === 'PRIMARY') {
      router.push('/(tabs)/mortgage');
    } else {
      router.push('/(tabs)/cash-flow');
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: screenBottomPadding },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Utility Ribbon / Quick Action */}
        <View style={styles.topRibbon}>
          <View>
            <Text style={styles.ribbonCategory}>ASSET DISTRIBUTION</Text>
            <Text style={styles.ribbonTitle}>Executive Wealth Matrix</Text>
          </View>
          <Link href="/add-property" asChild>
            <TouchableOpacity
              style={styles.addPropertyBtn}
              onPress={() => triggerLightImpact()}
              activeOpacity={0.8}
            >
              <Ionicons name="add-circle" size={18} color="#F59E0B" />
              <Text style={styles.addPropertyBtnText}>ADD PROPERTY</Text>
            </TouchableOpacity>
          </Link>
        </View>

        {/* Unified KPI Balance Hero Card */}
        <ExecutiveWealthHero
          summary={summary}
          totalPropertiesCount={properties.length}
        />

        {/* Primary Residence Spotlight Card */}
        {primaryResidence ? (
          <PrimaryResidenceSpotlight property={primaryResidence} />
        ) : null}

        {/* Streamlined Portfolio Holdings Section */}
        <View style={styles.holdingsSection}>
          <View style={styles.holdingsHeaderRow}>
            <View style={styles.holdingsTitleGroup}>
              <Text style={styles.holdingsTitle}>Portfolio Holdings</Text>
              <View style={styles.countBadge}>
                <Text style={styles.countBadgeText}>
                  {properties.length} {properties.length === 1 ? 'Asset' : 'Assets'}
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.sortBtn}
              onPress={cycleSort}
              activeOpacity={0.7}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Text style={styles.sortBtnText}>Sort: {sortBy}</Text>
              <Ionicons name="swap-vertical" size={14} color="#A1A1AA" />
            </TouchableOpacity>
          </View>

          {/* Segmented Filter Switcher */}
          <View style={styles.segmentedFilter}>
            <TouchableOpacity
              style={[
                styles.filterTab,
                filter === 'ALL' && styles.filterTabActive,
              ]}
              onPress={() => {
                triggerSelectionHaptic();
                setFilter('ALL');
              }}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.filterTabText,
                  filter === 'ALL' && styles.filterTabTextActive,
                ]}
              >
                All ({properties.length})
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.filterTab,
                filter === 'PRIMARY' && styles.filterTabActive,
              ]}
              onPress={() => {
                triggerSelectionHaptic();
                setFilter('PRIMARY');
              }}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.filterTabText,
                  filter === 'PRIMARY' && styles.filterTabTextActive,
                ]}
              >
                Primary ({primaryCount})
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.filterTab,
                filter === 'RENTAL' && styles.filterTabActive,
              ]}
              onPress={() => {
                triggerSelectionHaptic();
                setFilter('RENTAL');
              }}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.filterTabText,
                  filter === 'RENTAL' && styles.filterTabTextActive,
                ]}
              >
                Rentals ({rentalCount})
              </Text>
            </TouchableOpacity>
          </View>

          {/* High Density Asset Rows Stream */}
          <View style={styles.assetList}>
            {sortedProperties.map((prop) => (
              <StreamlinedPropertyRow
                key={prop.id}
                property={prop}
                onPress={handlePropertyPress}
              />
            ))}
          </View>
        </View>

        {/* Real-Time Analytical Insight Micro-Card */}
        <AnalyticalInsightCard
          onPress={() => {
            router.push('/(tabs)/mortgage');
          }}
        />

        {/* Progressive Disclosure: Quick Homeowner Financing Simulator */}
        <CollapsibleSection
          title="Homeowner Financing Simulator"
          subtitle="Simulate mortgage payments, down payment modeling & escrows"
          badge={`$${Math.round(totalWithPmi)}/mo`}
          icon="calculator-outline"
        >
          {/* Highlight Payment Preview */}
          <View style={styles.simulatorHeroCard}>
            <Text style={styles.simHeroLabel}>SIMULATED MONTHLY PAYMENT</Text>
            <Text style={styles.simHeroValue}>
              ${totalWithPmi.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </Text>
            <Text style={styles.simHeroSub}>
              P&I: ${mortgageResult.monthlyPrincipalAndInterest.toLocaleString()} | Escrows: ${monthlyEscrowTotal.toLocaleString()}/mo
            </Text>
          </View>

          {/* PMI Auto-Detection */}
          <PmiIndicator
            loanAmount={mortgageResult.loanAmount}
            homePrice={homePrice}
          />

          {/* Stacked Outflow Bar */}
          <StackedOutflowBar
            principalAndInterest={mortgageResult.monthlyPrincipalAndInterest}
            propertyTax={mortgageResult.monthlyPropertyTax}
            insurance={mortgageResult.monthlyInsurance}
            hoa={mortgageResult.monthlyHOA}
            pmi={ltvResult.requiresPMI ? ltvResult.estimatedMonthlyPMI : 0}
            totalMonthlyPayment={totalWithPmi}
          />

          {/* Core Controls */}
          <SliderInput
            label="Home Purchase Price"
            value={homePrice}
            onChange={(val) => {
              setHomePrice(val);
              const ratio = homePrice > 0 ? downPayment / homePrice : 0.2;
              setDownPayment(Math.round(val * ratio));
            }}
            min={50000}
            max={2000000}
            step={5000}
            prefix="$"
            accentColor="#F59E0B"
          />

          {/* Down Payment Slider with Quick Chips */}
          <View style={styles.downPaymentHeaderRow}>
            <Text style={styles.subLabel}>Down Payment ({mortgageResult.downPaymentPercent}%)</Text>
            <View style={styles.chipRow}>
              {[5, 10, 20, 25].map((pct) => (
                <TouchableOpacity
                  key={pct}
                  style={[
                    styles.chip,
                    Math.abs(mortgageResult.downPaymentPercent - pct) < 0.5 && styles.chipActive,
                  ]}
                  onPress={() => setDownPaymentPercent(pct)}
                  activeOpacity={0.7}
                  hitSlop={{ top: 6, bottom: 6, left: 4, right: 4 }}
                >
                  <Text
                    style={[
                      styles.chipText,
                      Math.abs(mortgageResult.downPaymentPercent - pct) < 0.5 && styles.chipTextActive,
                    ]}
                  >
                    {pct}%
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <SliderInput
            label="Down Payment Amount"
            value={downPayment}
            onChange={setDownPayment}
            min={0}
            max={homePrice}
            step={1000}
            prefix="$"
            accentColor="#38BDF8"
          />

          <SliderInput
            label="Mortgage Interest Rate"
            value={interestRate}
            onChange={setInterestRate}
            min={1.0}
            max={15.0}
            step={0.125}
            suffix="%"
            accentColor="#818CF8"
          />

          {/* Loan Term Toggle Buttons */}
          <View style={styles.termContainer}>
            <Text style={styles.subLabel}>Loan Duration (Years)</Text>
            <View style={styles.termToggleRow}>
              <TouchableOpacity
                style={[styles.termBtn, loanTerm === 15 && styles.termBtnActive]}
                onPress={() => handleTermChange(15)}
                activeOpacity={0.8}
              >
                <Text style={[styles.termBtnText, loanTerm === 15 && styles.termBtnTextActive]}>
                  15-Year Fixed
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.termBtn, loanTerm === 30 && styles.termBtnActive]}
                onPress={() => handleTermChange(30)}
                activeOpacity={0.8}
              >
                <Text style={[styles.termBtnText, loanTerm === 30 && styles.termBtnTextActive]}>
                  30-Year Fixed
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Property Tax */}
          <SliderInput
            label="Annual Property Tax"
            value={propertyTax}
            onChange={setPropertyTax}
            min={0}
            max={25000}
            step={100}
            prefix="$"
            helperText={`$${Math.round(propertyTax / 12)}/mo`}
            accentColor="#F59E0B"
          />

          {/* Home Insurance */}
          <SliderInput
            label="Annual Home Insurance"
            value={insurance}
            onChange={setInsurance}
            min={0}
            max={10000}
            step={50}
            prefix="$"
            helperText={`$${Math.round(insurance / 12)}/mo`}
            accentColor="#818CF8"
          />

          {/* HOA Dues */}
          <SliderInput
            label="Monthly HOA Dues"
            value={hoa}
            onChange={setHoa}
            min={0}
            max={2000}
            step={25}
            prefix="$"
            suffix="/mo"
            accentColor="#A78BFA"
          />
        </CollapsibleSection>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#09090B',
  },
  scrollContent: {
    padding: 16,
  },
  topRibbon: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  ribbonCategory: {
    color: '#71717A',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  ribbonTitle: {
    color: '#FAFAFA',
    fontSize: 20,
    fontWeight: '800',
    marginTop: 1,
  },
  addPropertyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(245, 158, 11, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 12,
    gap: 6,
  },
  addPropertyBtnText: {
    color: '#F59E0B',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  holdingsSection: {
    marginBottom: 16,
  },
  holdingsHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  holdingsTitleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  holdingsTitle: {
    color: '#FAFAFA',
    fontSize: 16,
    fontWeight: '700',
  },
  countBadge: {
    backgroundColor: '#27272A',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  countBadgeText: {
    color: '#A1A1AA',
    fontSize: 10,
    fontWeight: '600',
  },
  sortBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  sortBtnText: {
    color: '#A1A1AA',
    fontSize: 11,
  },
  segmentedFilter: {
    flexDirection: 'row',
    backgroundColor: '#121216',
    borderRadius: 12,
    padding: 3,
    marginBottom: 10,
    gap: 4,
  },
  filterTab: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterTabActive: {
    backgroundColor: '#27272A',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  filterTabText: {
    color: '#71717A',
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  filterTabTextActive: {
    color: '#FAFAFA',
  },
  assetList: {
    marginTop: 2,
  },
  simulatorHeroCard: {
    backgroundColor: '#18181B',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#27272A',
    alignItems: 'center',
  },
  simHeroLabel: {
    color: '#38BDF8',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  simHeroValue: {
    color: '#FAFAFA',
    fontSize: 28,
    fontWeight: '900',
    marginBottom: 4,
  },
  simHeroSub: {
    color: '#A1A1AA',
    fontSize: 11,
  },
  downPaymentHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  subLabel: {
    color: '#D4D4D8',
    fontSize: 13,
    fontWeight: '500',
  },
  chipRow: {
    flexDirection: 'row',
    gap: 6,
  },
  chip: {
    backgroundColor: '#27272A',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  chipActive: {
    backgroundColor: '#38BDF8',
  },
  chipText: {
    color: '#A1A1AA',
    fontSize: 11,
    fontWeight: '600',
  },
  chipTextActive: {
    color: '#09090B',
    fontWeight: '700',
  },
  termContainer: {
    marginBottom: 16,
  },
  termToggleRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
  },
  termBtn: {
    flex: 1,
    backgroundColor: '#27272A',
    height: 44,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  termBtnActive: {
    backgroundColor: '#38BDF8',
  },
  termBtnText: {
    color: '#A1A1AA',
    fontSize: 13,
    fontWeight: '600',
  },
  termBtnTextActive: {
    color: '#09090B',
    fontWeight: '700',
  },
});
