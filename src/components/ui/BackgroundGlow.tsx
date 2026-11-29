import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Defs, RadialGradient, Stop, Rect } from 'react-native-svg';

interface BackgroundGlowProps {
  variant?: 'default' | 'onboarding' | 'topLeft';
}

export const BackgroundGlow: React.FC<BackgroundGlowProps> = ({
  variant = 'default',
}) => {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {(variant === 'default') && (
        <View style={{ position: 'absolute', top: -110, right: -100, width: 360, height: 360 }}>
          <Svg width="100%" height="100%" viewBox="0 0 360 360">
            <Defs>
              <RadialGradient id="glowTopRight" cx="50%" cy="50%" r="50%">
                <Stop offset="0%" stopColor="#7E5DF6" stopOpacity="0.32" />
                <Stop offset="55%" stopColor="#B5CBFC" stopOpacity="0.18" />
                <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </RadialGradient>
            </Defs>
            <Rect x="0" y="0" width="360" height="360" fill="url(#glowTopRight)" />
          </Svg>
        </View>
      )}

      {variant === 'topLeft' && (
        <View style={{ position: 'absolute', top: -140, left: -120, width: 380, height: 380 }}>
          <Svg width="100%" height="100%" viewBox="0 0 380 380">
            <Defs>
              <RadialGradient id="glowTopLeft" cx="50%" cy="50%" r="50%">
                <Stop offset="0%" stopColor="#7E5DF6" stopOpacity="0.28" />
                <Stop offset="55%" stopColor="#B5CBFC" stopOpacity="0.16" />
                <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </RadialGradient>
            </Defs>
            <Rect x="0" y="0" width="380" height="380" fill="url(#glowTopLeft)" />
          </Svg>
        </View>
      )}

      {(variant === 'default' || variant === 'onboarding') && (
        <View style={{ position: 'absolute', bottom: -120, right: -100, width: 340, height: 340 }}>
          <Svg width="100%" height="100%" viewBox="0 0 340 340">
            <Defs>
              <RadialGradient id="glowBottomRight" cx="50%" cy="50%" r="50%">
                <Stop offset="0%" stopColor="#7E5DF6" stopOpacity="0.26" />
                <Stop offset="55%" stopColor="#B5CBFC" stopOpacity="0.14" />
                <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </RadialGradient>
            </Defs>
            <Rect x="0" y="0" width="340" height="340" fill="url(#glowBottomRight)" />
          </Svg>
        </View>
      )}
    </View>
  );
};
