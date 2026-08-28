import React, { Component, ErrorInfo, ReactNode } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { triggerLightImpact, triggerWarningHaptic } from '../utils/haptics';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  onReset?: () => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

/**
 * Global Defensive Error Boundary
 * Prevents native unhandled exception crashes by rendering a graceful recovery UI.
 */
export class ErrorBoundary extends Component<Props, State> {
  public override state: State = {
    hasError: false,
    error: null,
    errorInfo: null,
  };

  public static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error };
  }

  public override componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    triggerWarningHaptic();
    // Safely log in production without crashing
    if (__DEV__) {
      console.error('[ErrorBoundary] Unhandled UI Exception caught:', error, errorInfo);
    }
    this.setState({ error, errorInfo });
  }

  private handleRetry = () => {
    triggerLightImpact();
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  private handleReset = () => {
    triggerLightImpact();
    if (this.props.onReset) {
      try {
        this.props.onReset();
      } catch (err) {
        if (__DEV__) console.error('[ErrorBoundary] Error during onReset:', err);
      }
    }
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  public override render(): ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      const errorMessage = this.state.error?.message || 'An unexpected rendering error occurred.';
      const componentStack = this.state.errorInfo?.componentStack;

      return (
        <SafeAreaView style={styles.safeArea}>
          <StatusBar barStyle="light-content" backgroundColor="#09090B" />
          <View style={styles.container}>
            <View style={styles.content}>
              {/* Error Icon Shield */}
              <View style={styles.iconContainer}>
                <Ionicons name="warning-outline" size={48} color="#F43F5E" />
              </View>

              {/* Title & Description */}
              <Text style={styles.title}>Something Went Wrong</Text>
              <Text style={styles.subtitle}>
                PropGem encountered an unexpected interface issue. Your portfolio data is safe.
              </Text>

              {/* Technical Error Preview Box */}
              <View style={styles.errorBox}>
                <Text style={styles.errorBoxLabel}>DIAGNOSTIC DETAILS</Text>
                <ScrollView style={styles.errorScrollView} nestedScrollEnabled>
                  <Text style={styles.errorMessage}>{errorMessage}</Text>
                  {__DEV__ && componentStack ? (
                    <Text style={styles.stackTrace}>{componentStack}</Text>
                  ) : null}
                </ScrollView>
              </View>

              {/* Action Buttons */}
              <View style={styles.buttonGroup}>
                <TouchableOpacity
                  style={styles.primaryButton}
                  onPress={this.handleRetry}
                  activeOpacity={0.8}
                >
                  <Ionicons name="refresh" size={18} color="#09090B" />
                  <Text style={styles.primaryButtonText}>Reload Interface</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.secondaryButton}
                  onPress={this.handleReset}
                  activeOpacity={0.8}
                >
                  <Ionicons name="trash-outline" size={18} color="#FAFAFA" />
                  <Text style={styles.secondaryButtonText}>Reset App State</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </SafeAreaView>
      );
    }

    return this.props.children;
  }
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#09090B',
  },
  container: {
    flex: 1,
    backgroundColor: '#09090B',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  content: {
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(244, 63, 94, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(244, 63, 94, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FAFAFA',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#A1A1AA',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  errorBox: {
    width: '100%',
    backgroundColor: '#18181B',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#27272A',
    padding: 14,
    marginBottom: 24,
    maxHeight: 160,
  },
  errorBoxLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#F43F5E',
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  errorScrollView: {
    maxHeight: 120,
  },
  errorMessage: {
    fontSize: 12,
    color: '#E4E4E7',
    fontFamily: 'monospace',
    lineHeight: 16,
  },
  stackTrace: {
    fontSize: 10,
    color: '#71717A',
    fontFamily: 'monospace',
    marginTop: 8,
  },
  buttonGroup: {
    width: '100%',
    gap: 12,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#38BDF8',
    borderRadius: 12,
    paddingVertical: 14,
    gap: 8,
    minHeight: 48,
  },
  primaryButtonText: {
    color: '#09090B',
    fontSize: 15,
    fontWeight: '700',
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#27272A',
    borderWidth: 1,
    borderColor: '#3F3F46',
    borderRadius: 12,
    paddingVertical: 14,
    gap: 8,
    minHeight: 48,
  },
  secondaryButtonText: {
    color: '#FAFAFA',
    fontSize: 15,
    fontWeight: '600',
  },
});
