import React from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Linking,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PropGemEmblem } from './icons/PropGemIcons';
import { triggerLightImpact, triggerSuccessHaptic } from '../utils/haptics';

export interface ForceUpdateModalProps {
  visible: boolean;
  updateUrl: string;
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export const ForceUpdateModal: React.FC<ForceUpdateModalProps> = ({
  visible,
  updateUrl,
  title = 'Update Required',
  message = 'A critical update is required to continue using PropGem. Please update to the latest version to ensure stability and uninterrupted financial calculations.',
  onRetry,
}) => {
  const handleUpdate = async () => {
    triggerSuccessHaptic();
    try {
      const supported = await Linking.canOpenURL(updateUrl);
      if (supported) {
        await Linking.openURL(updateUrl);
      } else {
        await Linking.openURL('https://play.google.com/store/apps/details?id=com.cqs.propgem');
      }
    } catch {
      // Fallback
    }
  };

  const handleRetry = () => {
    triggerLightImpact();
    if (onRetry) {
      onRetry();
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent={false}
      statusBarTranslucent
      onRequestClose={() => {
        // Prevent hardware back button dismiss on Android
      }}
    >
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" backgroundColor="#09090B" />
        <View style={styles.container}>
          {/* Top Decorative Emblem */}
          <View style={styles.emblemContainer}>
            <PropGemEmblem size={64} accentColor="#38BDF8" color="#FAFAFA" />
          </View>

          {/* Icon Badge */}
          <View style={styles.badgeContainer}>
            <View style={styles.iconCircle}>
              <Ionicons name="cloud-download-outline" size={36} color="#38BDF8" />
            </View>
          </View>

          {/* Title & Description */}
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>

          {/* Feature Highlights Card */}
          <View style={styles.highlightCard}>
            <View style={styles.highlightRow}>
              <Ionicons name="shield-checkmark" size={18} color="#10B981" />
              <Text style={styles.highlightText}>Improved Core Financial Engines</Text>
            </View>
            <View style={styles.highlightRow}>
              <Ionicons name="speedometer" size={18} color="#38BDF8" />
              <Text style={styles.highlightText}>Enhanced Startup Speed & Reliability</Text>
            </View>
            <View style={styles.highlightRow}>
              <Ionicons name="layers" size={18} color="#F59E0B" />
              <Text style={styles.highlightText}>Latest Portfolio & Tax Calculators</Text>
            </View>
          </View>

          {/* Primary Action Buttons */}
          <View style={styles.actionContainer}>
            <TouchableOpacity
              style={styles.updateButton}
              onPress={handleUpdate}
              activeOpacity={0.8}
            >
              <Ionicons name="arrow-up-circle" size={20} color="#09090B" />
              <Text style={styles.updateButtonText}>Update Now</Text>
            </TouchableOpacity>

            {onRetry ? (
              <TouchableOpacity
                style={styles.retryButton}
                onPress={handleRetry}
                activeOpacity={0.7}
              >
                <Ionicons name="refresh" size={16} color="#A1A1AA" />
                <Text style={styles.retryButtonText}>Check Again</Text>
              </TouchableOpacity>
            ) : null}
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#09090B',
  },
  container: {
    flex: 1,
    backgroundColor: '#09090B',
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emblemContainer: {
    marginBottom: 20,
  },
  badgeContainer: {
    marginBottom: 20,
  },
  iconCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: 'rgba(56, 189, 248, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FAFAFA',
    textAlign: 'center',
    marginBottom: 10,
  },
  message: {
    fontSize: 14,
    color: '#A1A1AA',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
    paddingHorizontal: 12,
  },
  highlightCard: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#18181B',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#27272A',
    padding: 16,
    gap: 12,
    marginBottom: 28,
  },
  highlightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  highlightText: {
    color: '#E4E4E7',
    fontSize: 13,
    fontWeight: '600',
  },
  actionContainer: {
    width: '100%',
    maxWidth: 360,
    gap: 12,
  },
  updateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#38BDF8',
    borderRadius: 12,
    paddingVertical: 15,
    gap: 8,
    minHeight: 50,
  },
  updateButtonText: {
    color: '#09090B',
    fontSize: 16,
    fontWeight: '800',
  },
  retryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#18181B',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#27272A',
    paddingVertical: 12,
    gap: 6,
    minHeight: 44,
  },
  retryButtonText: {
    color: '#A1A1AA',
    fontSize: 13,
    fontWeight: '600',
  },
});
