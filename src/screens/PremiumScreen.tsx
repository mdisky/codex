import React from 'react';
import {ScrollView, StyleSheet, Text} from 'react-native';
import {PrimaryButton} from '../components/PrimaryButton';
import {buyPro} from '../services/premiumService';

export function PremiumScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Pro Upgrade (One-time ₹79)</Text>
      <Text style={styles.item}>• No ads</Text>
      <Text style={styles.item}>• Unlimited batch resize</Text>
      <Text style={styles.item}>• ZIP export support</Text>
      <Text style={styles.item}>• Faster processing queue</Text>
      <PrimaryButton label="Unlock Pro" onPress={() => buyPro()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {padding: 16, gap: 10, backgroundColor: '#fff'},
  title: {fontSize: 22, fontWeight: '800', color: '#111827'},
  item: {fontSize: 15, color: '#374151'}
});
