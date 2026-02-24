import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../types';
import {PrimaryButton} from '../components/PrimaryButton';
import {GOVT_PRESETS} from '../constants/presets';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export function HomeScreen({navigation}: Props) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Photo Resizer in KB</Text>
      <Text style={styles.subtitle}>Compress to exact size for SSC, Railway, PAN, Passport forms (offline).</Text>

      <PrimaryButton label="Single Image Resize" onPress={() => navigation.navigate('SingleResize')} />
      <PrimaryButton label="Batch Resize" onPress={() => navigation.navigate('BatchResize')} />
      <PrimaryButton label="History" onPress={() => navigation.navigate('History')} />
      <PrimaryButton label="Settings" onPress={() => navigation.navigate('Settings')} />
      <PrimaryButton label="Upgrade to Pro ₹79" onPress={() => navigation.navigate('Premium')} />

      <Text style={styles.section}>Govt Form Presets</Text>
      {GOVT_PRESETS.map(p => (
        <View key={p.id} style={styles.presetPill}>
          <Text style={styles.presetText}>{p.title}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {padding: 16, gap: 12, backgroundColor: '#fff'},
  title: {fontSize: 24, fontWeight: '800', color: '#111827'},
  subtitle: {fontSize: 14, color: '#4B5563', marginBottom: 8},
  section: {marginTop: 8, fontSize: 16, fontWeight: '700', color: '#111827'},
  presetPill: {padding: 10, borderRadius: 10, backgroundColor: '#ECFDF5'},
  presetText: {color: '#166534', fontWeight: '600'}
});
