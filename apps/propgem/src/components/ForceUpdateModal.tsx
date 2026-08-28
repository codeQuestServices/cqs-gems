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
  isBypassAllowed?: boolean;
  isLoopDetected?: boolean;
  onRetry?: () => void;
  onDismiss?: () => void;
  onRecordRedirect?: () => void;
}

export const ForceUpdateModal: React.FC<ForceUpdateModalProps> = ({
  visible,
  updateUrl,
  title = 'Update Required',
  message = 'A critical update is required to continue using PropGem. Please update to the latest version to ensure stability and uninterrupted financial calculations.',
  isBypassAllowed = false,
  isLoopDetected = false,
  onRetry,
  onDismiss,
  onRecordRedirect,
}) => {
  const handleUpdate = async () => {
    triggerSuccessHaptic();
    if (onRecordRedirect) {
      onRecordRedirect();
    }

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

  const handleDismiss = () => {
    triggerLightImpact();
    if (onDismiss) {
      onDismiss();
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent={false}
      statusBarTranslucent
      onRequestClose={() => {
        // Prevent back button dismiss unless bypass is allowed
        if (isBypassAllowed && onDismiss) {
          onDismiss();
        }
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

          {/* Staged Rollout Loop Detection Banner */}
          {isLoopDetected ? (
            <View style={styles.stagedRolloutBanner}>
              <Ionicons name="information-circle" size={18} color="#F59E0B" />
              <Text style={styles.stagedRolloutText}>
                An update is rolling out on the Play Store. Please check back shortly.
              </Text>
            </View>
          ) : null}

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

          {/* Action Buttons */}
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
                <Text style={styles.retryButtonText}>Retry Connection / Refresh</Text>
              </TouchableOpacity>
            ) : null}

            {isBypassAllowed && onDismiss ? (
              <TouchableOpacity
                style={styles.bypassButton}
                onPress={handleDismiss}
                activeOpacity={0.7}
              >
                <Text style={styles.bypassButtonText}>Continue with current version</Text>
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
    marginBottom: 16,
  },
  badgeContainer: {
    marginBottom: 16,
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(56, 189, 248, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FAFAFA',
    textAlign: 'center',
    marginBottom: 8,
  },
  message: {
    fontSize: 13,
    color: '#A1A1AA',
    textAlign: 'center',
    lineHeight: 19,
    marginBottom: 18,
    paddingHorizontal: 12,
  },
  stagedRolloutBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(245, 158, 11, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.35)',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
    marginBottom: 16,
    width: '100%',
    maxWidth: 360,
  },
  stagedRolloutText: {
    color: '#FBBF24',
    fontSize: 12,
    fontWeight: '600',
    flex: 1,
    lineHeight: 16,
  },
  highlightCard: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#18181B',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#27272A',
    padding: 14,
    gap: 10,
    marginBottom: 24,
  },
  highlightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  highlightText: {
    color: '#E4E4E7',
    fontSize: 12,
    fontWeight: '600',
  },
  actionContainer: {
    width: '100%',
    maxWidth: 360,
    gap: 10,
  },
  updateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#38BDF8',
    borderRadius: 12,
    paddingVertical: 14,
    gap: 8,
    minHeight: 48,
  },
  updateButtonText: {
    color: '#09090B',
    fontSize: 15,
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
    color: '#D4D4D8',
    fontSize: 13,
    fontWeight: '600',
  },
  bypassButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    minHeight: 40,
  },
  bypassButtonText: {
    color: '#71717A',
    fontSize: 12,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});
