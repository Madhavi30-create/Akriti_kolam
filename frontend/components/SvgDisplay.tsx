import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { SvgXml } from 'react-native-svg';

interface SvgDisplayProps {
  svgData: string;
  width?: number;
  height?: number;
  style?: any;
}

const SvgDisplay: React.FC<SvgDisplayProps> = ({ svgData, width = 300, height = 300, style }) => {
  // Clean the SVG data to ensure it's valid
  const cleanSvgData = svgData
    .replace(/xmlns="[^"]*"/g, 'xmlns="http://www.w3.org/2000/svg"')
    .replace(/width="\d+"/g, `width="${width}"`)
    .replace(/height="\d+"/g, `height="${height}"`);

  return (
    <View style={[styles.container, style]}>
      <SvgXml 
        xml={cleanSvgData} 
        width={width} 
        height={height}
        style={styles.svg}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#D4AF37',
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  svg: {
    backgroundColor: 'transparent',
  },
});

export default SvgDisplay;