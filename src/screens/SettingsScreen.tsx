import React from 'react';
import {ScrollView, StyleSheet, Text, useColorScheme, View} from 'react-native';

export function SettingsScreen() {
  const scheme = useColorScheme();
  return (
    <ScrollView contentContainerStyle={[styles.container, scheme === 'dark' && styles.dark]}>
      <Text style={[styles.heading, scheme === 'dark' && styles.darkText]}>Privacy</Text>
      <View style={styles.card}>
        <Text style={[styles.body, scheme === 'dark' && styles.darkText]}>
          Images never leave your device. 100% offline processing.
        </Text>
      </View>
      <Text style={[styles.heading, scheme === 'dark' && styles.darkText]}>Performance</Text>
      <Text style={[styles.body, scheme === 'dark' && styles.darkText]}>
        Uses URI-only processing, iterative compression, and temporary file cleanup strategy to avoid memory spikes with large images.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {padding: 16, gap: 12, backgroundColor: '#fff'},
  dark: {backgroundColor: '#111827'},
  heading: {fontWeight: '700', fontSize: 18, color: '#111827'},
  body: {fontSize: 14, color: '#374151'},
  darkText: {color: '#F3F4F6'},
  card: {padding: 12, borderRadius: 10, backgroundColor: '#ECFDF5'}
});
