import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { colors } from '../theme/brand'

export function BrandLogo({ compact = false }) {
  return (
    <View style={styles.wrap}>
      <Text style={[styles.word, compact && styles.wordCompact]}>
        habilita <Text style={styles.highlight}>fácil</Text>
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'flex-start',
  },
  word: {
    fontSize: 50,
    fontWeight: '700',
    color: colors.textStrong,
    letterSpacing: -0.6,
    textTransform: 'lowercase',
  },
  wordCompact: {
    fontSize: 34,
  },
  highlight: {
    color: colors.yellow,
    fontWeight: '700',
  },
})
