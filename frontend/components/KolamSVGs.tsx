import React from 'react';
import { View } from 'react-native';
import Svg, { 
  Circle, 
  Path, 
  Rect, 
  G, 
  Line,
  Polygon
} from 'react-native-svg';

interface KolamProps {
  width?: number;
  height?: number;
  style?: any;
}

export const LotusKolam: React.FC<KolamProps> = ({ width = 200, height = 200, style }) => (
  <View style={style}>
    <Svg width={width} height={height} viewBox="0 0 300 300">
      <Rect width="300" height="300" fill="#FFF8DC"/>
      
      {/* Central dot */}
      <Circle cx="150" cy="150" r="5" fill="#8B0000"/>
      
      {/* Outer petals - 8-fold symmetry */}
      <G stroke="#D4AF37" strokeWidth="2" fill="#FFE4B5">
        <Path d="M 150 90 Q 130 110 150 120 Q 170 110 150 90" />
        <Path d="M 181.8 118.2 Q 161.8 138.2 171.8 148.2 Q 191.8 128.2 181.8 118.2" />
        <Path d="M 210 150 Q 190 130 180 150 Q 190 170 210 150" />
        <Path d="M 181.8 181.8 Q 161.8 161.8 151.8 181.8 Q 171.8 201.8 181.8 181.8" />
        <Path d="M 150 210 Q 170 190 150 180 Q 130 190 150 210" />
        <Path d="M 118.2 181.8 Q 138.2 161.8 128.2 151.8 Q 108.2 171.8 118.2 181.8" />
        <Path d="M 90 150 Q 110 170 120 150 Q 110 130 90 150" />
        <Path d="M 118.2 118.2 Q 138.2 138.2 148.2 118.2 Q 128.2 98.2 118.2 118.2" />
      </G>
      
      {/* Inner petals */}
      <G stroke="#D4AF37" strokeWidth="1.5" fill="#FFE4B5" opacity="0.8">
        <Path d="M 150 125 Q 138 135 150 140 Q 162 135 150 125" />
        <Path d="M 165 135 Q 155 147 165 150 Q 175 138 165 135" />
        <Path d="M 175 150 Q 165 162 175 165 Q 185 153 175 150" />
        <Path d="M 165 165 Q 155 153 150 165 Q 162 175 165 165" />
        <Path d="M 150 175 Q 162 165 150 160 Q 138 165 150 175" />
        <Path d="M 135 165 Q 145 153 135 150 Q 125 162 135 165" />
        <Path d="M 125 150 Q 135 138 125 135 Q 115 147 125 150" />
        <Path d="M 135 135 Q 145 147 150 135 Q 138 125 135 135" />
      </G>
      
      {/* Decorative border */}
      <Circle cx="150" cy="150" r="80" fill="none" stroke="#8B4513" strokeWidth="1" opacity="0.5"/>
      <Circle cx="150" cy="150" r="100" fill="none" stroke="#8B4513" strokeWidth="1" opacity="0.3"/>
      
      {/* Corner dots */}
      <Circle cx="70" cy="70" r="3" fill="#8B0000"/>
      <Circle cx="230" cy="70" r="3" fill="#8B0000"/>
      <Circle cx="70" cy="230" r="3" fill="#8B0000"/>
      <Circle cx="230" cy="230" r="3" fill="#8B0000"/>
    </Svg>
  </View>
);

export const SikkuKolam: React.FC<KolamProps> = ({ width = 200, height = 200, style }) => (
  <View style={style}>
    <Svg width={width} height={height} viewBox="0 0 300 300">
      <Rect width="300" height="300" fill="#FFF8DC"/>
      
      {/* Dot grid */}
      <G fill="#8B0000">
        <Circle cx="90" cy="90" r="4"/>
        <Circle cx="150" cy="90" r="4"/>
        <Circle cx="210" cy="90" r="4"/>
        <Circle cx="90" cy="150" r="4"/>
        <Circle cx="210" cy="150" r="4"/>
        <Circle cx="90" cy="210" r="4"/>
        <Circle cx="150" cy="210" r="4"/>
        <Circle cx="210" cy="210" r="4"/>
      </G>
      
      {/* Continuous Sikku line pattern */}
      <G stroke="#D4AF37" strokeWidth="3" fill="none">
        <Path d="M 60 120 
                 Q 90 60 120 120 
                 Q 60 150 120 180 
                 Q 150 120 180 180 
                 Q 240 150 180 120 
                 Q 210 60 240 120
                 Q 210 240 180 180
                 Q 150 210 120 180
                 Q 90 240 60 180
                 Q 120 150 60 120 Z"/>
      </G>
      
      {/* Inner decorative loops */}
      <Path stroke="#D4AF37" strokeWidth="2" fill="none" 
            d="M 130 130 Q 150 115 170 130 Q 185 150 170 170 Q 150 185 130 170 Q 115 150 130 130 Z"/>
      
      {/* Central geometric motif */}
      <G stroke="#8B4513" strokeWidth="2" fill="#FFE4B5" opacity="0.7">
        <Path d="M 150 135 L 163 145 L 158 160 L 142 160 L 137 145 Z"/>
        <Circle cx="150" cy="150" r="3" fill="#8B0000"/>
      </G>
      
      {/* Mathematical symmetry indicators */}
      <G stroke="#8B4513" strokeWidth="1" opacity="0.3">
        <Line x1="50" y1="150" x2="250" y2="150"/>
        <Line x1="150" y1="50" x2="150" y2="250"/>
        <Line x1="80" y1="80" x2="220" y2="220"/>
        <Line x1="80" y1="220" x2="220" y2="80"/>
      </G>
    </Svg>
  </View>
);

export const PulliKolam: React.FC<KolamProps> = ({ width = 200, height = 200, style }) => (
  <View style={style}>
    <Svg width={width} height={height} viewBox="0 0 300 300">
      <Rect width="300" height="300" fill="#FFF8DC"/>
      
      {/* 5x5 Pulli (dot) grid */}
      <G fill="#8B0000">
        {/* Row 1 */}
        <Circle cx="70" cy="70" r="5"/>
        <Circle cx="110" cy="70" r="5"/>
        <Circle cx="150" cy="70" r="5"/>
        <Circle cx="190" cy="70" r="5"/>
        <Circle cx="230" cy="70" r="5"/>
        
        {/* Row 2 */}
        <Circle cx="70" cy="110" r="5"/>
        <Circle cx="110" cy="110" r="5"/>
        <Circle cx="150" cy="110" r="5"/>
        <Circle cx="190" cy="110" r="5"/>
        <Circle cx="230" cy="110" r="5"/>
        
        {/* Row 3 (center) */}
        <Circle cx="70" cy="150" r="5"/>
        <Circle cx="110" cy="150" r="5"/>
        <Circle cx="150" cy="150" r="6" fill="#D4AF37"/>
        <Circle cx="190" cy="150" r="5"/>
        <Circle cx="230" cy="150" r="5"/>
        
        {/* Row 4 */}
        <Circle cx="70" cy="190" r="5"/>
        <Circle cx="110" cy="190" r="5"/>
        <Circle cx="150" cy="190" r="5"/>
        <Circle cx="190" cy="190" r="5"/>
        <Circle cx="230" cy="190" r="5"/>
        
        {/* Row 5 */}
        <Circle cx="70" cy="230" r="5"/>
        <Circle cx="110" cy="230" r="5"/>
        <Circle cx="150" cy="230" r="5"/>
        <Circle cx="190" cy="230" r="5"/>
        <Circle cx="230" cy="230" r="5"/>
      </G>
      
      {/* Connecting lines around dots */}
      <G stroke="#D4AF37" strokeWidth="2" fill="none">
        {/* Outer boundary */}
        <Path d="M 50 110 Q 70 50 90 110 Q 110 50 130 110 Q 150 50 170 110 Q 190 50 210 110 Q 230 50 250 110"/>
        <Path d="M 50 190 Q 70 250 90 190 Q 110 250 130 190 Q 150 250 170 190 Q 190 250 210 190 Q 230 250 250 190"/>
        <Path d="M 110 50 Q 50 70 110 90 Q 50 110 110 130 Q 50 150 110 170 Q 50 190 110 210 Q 50 230 110 250"/>
        <Path d="M 190 50 Q 250 70 190 90 Q 250 110 190 130 Q 250 150 190 170 Q 250 190 190 210 Q 250 230 190 250"/>
        
        {/* Inner diamond pattern */}
        <Path d="M 130 130 Q 150 110 170 130 Q 190 150 170 170 Q 150 190 130 170 Q 110 150 130 130"/>
        
        {/* Cross patterns */}
        <Path d="M 150 90 Q 130 110 150 130 Q 170 110 150 90"/>
        <Path d="M 150 210 Q 130 190 150 170 Q 170 190 150 210"/>
        <Path d="M 90 150 Q 110 130 130 150 Q 110 170 90 150"/>
        <Path d="M 210 150 Q 190 130 170 150 Q 190 170 210 150"/>
      </G>
      
      {/* Decorative corner elements */}
      <G stroke="#8B4513" strokeWidth="1" fill="#FFE4B5" opacity="0.6">
        <Circle cx="90" cy="90" r="8"/>
        <Circle cx="210" cy="90" r="8"/>
        <Circle cx="90" cy="210" r="8"/>
        <Circle cx="210" cy="210" r="8"/>
      </G>
    </Svg>
  </View>
);

export const GeometricStarKolam: React.FC<KolamProps> = ({ width = 200, height = 200, style }) => (
  <View style={style}>
    <Svg width={width} height={height} viewBox="0 0 300 300">
      <Rect width="300" height="300" fill="#FFF8DC"/>
      
      {/* Central star pattern */}
      <G stroke="#D4AF37" strokeWidth="2" fill="#FFE4B5">
        <Path d="M 150 60 L 165 105 L 210 105 L 177.5 130 L 192.5 175 L 150 150 L 107.5 175 L 122.5 130 L 90 105 L 135 105 Z"/>
      </G>
      
      {/* Outer star ring */}
      <G stroke="#D4AF37" strokeWidth="1.5" fill="none">
        <Path d="M 150 40 L 160 80 L 200 80 L 172 100 L 182 140 L 150 120 L 118 140 L 128 100 L 100 80 L 140 80 Z"/>
      </G>
      
      {/* Inner geometric pattern */}
      <G stroke="#8B4513" strokeWidth="1" fill="#FFE4B5" opacity="0.8">
        <Path d="M 150 110 L 160 130 L 140 130 Z"/>
        <Path d="M 150 190 L 160 170 L 140 170 Z"/>
        <Path d="M 110 150 L 130 160 L 130 140 Z"/>
        <Path d="M 190 150 L 170 160 L 170 140 Z"/>
      </G>
      
      {/* Corner decorations */}
      <G stroke="#8B0000" strokeWidth="1" fill="none">
        <Circle cx="75" cy="75" r="15"/>
        <Circle cx="225" cy="75" r="15"/>
        <Circle cx="75" cy="225" r="15"/>
        <Circle cx="225" cy="225" r="15"/>
      </G>
      
      {/* Central dot */}
      <Circle cx="150" cy="150" r="4" fill="#8B0000"/>
    </Svg>
  </View>
);

export const SimpleKolam: React.FC<KolamProps> = ({ width = 200, height = 200, style }) => (
  <View style={style}>
    <Svg width={width} height={height} viewBox="0 0 300 300">
      <Rect width="300" height="300" fill="#FFF8DC"/>
      
      {/* Simple dot grid */}
      <G fill="#8B0000">
        <Circle cx="100" cy="100" r="4"/>
        <Circle cx="150" cy="100" r="4"/>
        <Circle cx="200" cy="100" r="4"/>
        <Circle cx="100" cy="150" r="4"/>
        <Circle cx="150" cy="150" r="4"/>
        <Circle cx="200" cy="150" r="4"/>
        <Circle cx="100" cy="200" r="4"/>
        <Circle cx="150" cy="200" r="4"/>
        <Circle cx="200" cy="200" r="4"/>
      </G>
      
      {/* Simple connecting curves */}
      <G stroke="#D4AF37" strokeWidth="2" fill="none">
        <Path d="M 80 125 Q 100 80 125 125 Q 150 80 175 125 Q 200 80 220 125"/>
        <Path d="M 80 175 Q 100 220 125 175 Q 150 220 175 175 Q 200 220 220 175"/>
        <Path d="M 125 80 Q 80 100 125 125 Q 80 150 125 175 Q 80 200 125 220"/>
        <Path d="M 175 80 Q 220 100 175 125 Q 220 150 175 175 Q 220 200 175 220"/>
      </G>
      
      {/* Central simple decoration */}
      <Circle cx="150" cy="150" r="12" fill="none" stroke="#8B4513" strokeWidth="2"/>
      <Circle cx="150" cy="150" r="6" fill="#FFE4B5" stroke="#8B4513" strokeWidth="1"/>
    </Svg>
  </View>
);

export const FestivalKolam: React.FC<KolamProps> = ({ width = 200, height = 200, style }) => (
  <View style={style}>
    <Svg width={width} height={height} viewBox="0 0 300 300">
      <Rect width="300" height="300" fill="#FFF8DC"/>
      
      {/* Complex mandala-like pattern */}
      <G stroke="#D4AF37" strokeWidth="2" fill="#FFE4B5">
        {/* Outer petals */}
        <Path d="M 150 50 Q 125 75 150 100 Q 175 75 150 50"/>
        <Path d="M 212 88 Q 187 113 212 138 Q 237 113 212 88"/>
        <Path d="M 250 150 Q 225 125 200 150 Q 225 175 250 150"/>
        <Path d="M 212 212 Q 187 187 212 162 Q 237 187 212 212"/>
        <Path d="M 150 250 Q 175 225 150 200 Q 125 225 150 250"/>
        <Path d="M 88 212 Q 113 187 88 162 Q 63 187 88 212"/>
        <Path d="M 50 150 Q 75 175 100 150 Q 75 125 50 150"/>
        <Path d="M 88 88 Q 113 113 88 138 Q 63 113 88 88"/>
      </G>
      
      {/* Inner ring */}
      <G stroke="#8B4513" strokeWidth="1.5" fill="#FFE4B5" opacity="0.9">
        <Path d="M 150 100 Q 135 115 150 130 Q 165 115 150 100"/>
        <Path d="M 185 135 Q 170 150 185 165 Q 200 150 185 135"/>
        <Path d="M 200 150 Q 185 165 170 150 Q 185 135 200 150"/>
        <Path d="M 185 165 Q 170 150 155 165 Q 170 180 185 165"/>
        <Path d="M 150 200 Q 165 185 150 170 Q 135 185 150 200"/>
        <Path d="M 115 165 Q 130 150 115 135 Q 100 150 115 165"/>
        <Path d="M 100 150 Q 115 135 130 150 Q 115 165 100 150"/>
        <Path d="M 115 135 Q 130 150 145 135 Q 130 120 115 135"/>
      </G>
      
      {/* Central ornate design */}
      <Circle cx="150" cy="150" r="25" fill="none" stroke="#8B0000" strokeWidth="2"/>
      <Circle cx="150" cy="150" r="15" fill="#D4AF37" stroke="#8B0000" strokeWidth="1"/>
      <Circle cx="150" cy="150" r="8" fill="#8B0000"/>
      
      {/* Decorative dots around center */}
      <G fill="#8B0000">
        <Circle cx="150" cy="125" r="2"/>
        <Circle cx="175" cy="150" r="2"/>
        <Circle cx="150" cy="175" r="2"/>
        <Circle cx="125" cy="150" r="2"/>
      </G>
    </Svg>
  </View>
);

export const KolamComponents = {
  LotusKolam,
  SikkuKolam,
  PulliKolam,
  GeometricStarKolam,
  SimpleKolam,
  FestivalKolam
};