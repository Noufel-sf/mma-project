import React from 'react';
import { View } from 'react-native';
import Svg, { Path, Defs, LinearGradient, RadialGradient, Stop, Rect } from 'react-native-svg';

export const OtpEnvelopeIllustration: React.FC = () => {
  return (
    <View style={{ width: 200, height: 218, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={200} height={218} viewBox="0 0 229 250" fill="none">
        <Defs>
          <LinearGradient id="envFlapGrad" x1="114" y1="0" x2="114" y2="250" gradientUnits="userSpaceOnUse">
            <Stop offset="0%" stopColor="#7E5DF6" stopOpacity="0.9" />
            <Stop offset="50%" stopColor="#141418" />
            <Stop offset="100%" stopColor="#101010" />
          </LinearGradient>
          <RadialGradient id="envPurpleGlow" cx="50%" cy="42%" r="45%">
            <Stop offset="0%" stopColor="#7E5DF6" stopOpacity="0.85" />
            <Stop offset="65%" stopColor="#7E5DF6" stopOpacity="0.2" />
            <Stop offset="100%" stopColor="#0E0E0E" stopOpacity="0" />
          </RadialGradient>
          <LinearGradient id="envRim" x1="114" y1="100" x2="114" y2="250" gradientUnits="userSpaceOnUse">
            <Stop offset="0%" stopColor="#A78BFA" stopOpacity="0.8" />
            <Stop offset="100%" stopColor="#2E2E38" stopOpacity="0.4" />
          </LinearGradient>
        </Defs>

        {/* Outer open envelope silhouette */}
        <Path
          d="M228.366 227.522C228.366 239.528 218.634 249.26 206.629 249.26H21.7376C9.73224 249.26 0 239.528 0 227.522V112.417C0 106.573 2.35257 100.976 6.52711 96.8872L99.1085 6.20756C107.568 -2.07806 121.103 -2.06877 129.551 6.22845L221.86 96.8906C226.022 100.978 228.366 106.566 228.366 112.399V227.522Z"
          fill="#101010"
        />

        {/* Inner dark letter card with purple border */}
        <Rect
          x="18.5"
          y="78"
          width="191.7"
          height="155"
          rx="14"
          fill="#16161C"
          stroke="#7E5DF6"
          strokeWidth="1.2"
        />

        {/* Subtle purple starlight glow inside the envelope */}
        <Rect x="18.5" y="78" width="191.7" height="155" rx="14" fill="url(#envPurpleGlow)" />

        {/* Side flaps */}
        <Path
          d="M92.9813 205.763L51.0133 164.575C32.0346 145.949 0 159.395 0 185.986V227.522C0 239.528 13.4314 249.26 30 249.26H198.245C214.813 249.26 228.245 239.528 228.245 227.522V185.849C228.245 159.277 196.251 145.823 177.261 164.409L134.978 205.792C123.306 217.216 104.638 217.203 92.9813 205.763Z"
          fill="#0B0A0A"
          stroke="url(#envRim)"
          strokeWidth="1.5"
        />

        {/* Bottom front triangle */}
        <Path
          d="M228.245 244.182L126.765 144.425C119.832 137.609 108.718 137.601 101.776 144.407L0 244.182H228.245Z"
          fill="#0E0E0E"
          stroke="url(#envRim)"
          strokeWidth="1.4"
        />
      </Svg>
    </View>
  );
};
