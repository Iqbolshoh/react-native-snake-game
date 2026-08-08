import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors } from '../theme';

// Board fonida shaxmat naqshi (zebra) chizadi
// Nozik, o'yin ko'rinishini bezaydi
export default function BoardGrid({ cols, rows, cell, padding }) {
  const cells = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      if ((x + y) % 2 === 0) continue; // faqat toq katakcha
      cells.push(
        <View
          key={`${x}-${y}`}
          style={[
            styles.cell,
            {
              width: cell,
              height: cell,
              left: padding + x * cell,
              top: padding + y * cell,
            },
          ]}
        />,
      );
    }
  }
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {cells}
    </View>
  );
}

const styles = StyleSheet.create({
  cell: {
    position: 'absolute',
    backgroundColor: colors.surface,
    opacity: 0.15,
  },
});
