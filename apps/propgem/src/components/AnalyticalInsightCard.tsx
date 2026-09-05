import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { triggerLightImpact } from '../utils/haptics';

export interface AnalyticalInsightCardProps {
  title?: string;
  description?: string;
  onPress?: () => void;
}

export const AnalyticalInsightCard: React.FC<AnalyticalInsightCardProps> = ({
  title = 'Refinance / Rate Watch',
  description = 'Market 30Y fixed index dropped to 6.32%. No immediate primary refi trigger.',
  onPress,
}) => {
  const handlePress = () => {
    triggerLightImpact();
    if (onPress) onPress();
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={handlePress}
      activeOpacity={0.7}
    >
      <View style={styles.leftCol}>
        <View style={styles.iconCircle}>
          <Ionicons name="bulb-outline" size={18} color="#F59E0B" />
        </View>
        <View style={styles.textCol}>
          <Text style={styles.titleText}>{title}</Text>
          <Text style={styles.descriptionText}>{description}</Text>
        </View>
      </View>
      <Ionicons name="chevron-forward" size={16} color="#71717A" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#18181B',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: '#27272A',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  leftCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
    paddingRight: 8,
  },
  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: 'rgba(245, 158, 11, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textCol: {
    flex: 1,
  },
  titleText: {
    color: '#FAFAFA',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 2,
  },
  descriptionText: {
    color: '#A1A1AA',
    fontSize: 11,
    lineHeight: 15,
  },
});
