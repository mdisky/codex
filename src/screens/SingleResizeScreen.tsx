import React, {useState} from 'react';
import {Image, ScrollView, StyleSheet, Text, TextInput, View} from 'react-native';
import {launchImageLibrary} from 'react-native-image-picker';
import {PrimaryButton} from '../components/PrimaryButton';
import {compressToExactKB} from '../services/imageProcessor';
import {saveToHistory} from '../storage/historyStorage';
import {countResizeActionAndMaybeShowInterstitial} from '../services/adService';
import {getIsPro} from '../services/premiumService';

export function SingleResizeScreen() {
  const [uri, setUri] = useState('');
  const [targetKB, setTargetKB] = useState('100');
  const [qualityHint, setQualityHint] = useState('90');
  const [result, setResult] = useState<{before: number; after: number; outputUri: string} | null>(null);

  const pickImage = async () => {
    const res = await launchImageLibrary({mediaType: 'photo', selectionLimit: 1});
    const first = res.assets?.[0];
    if (first?.uri) {
      setUri(first.uri);
    }
  };

  const process = async () => {
    if (!uri) return;
    const processed = await compressToExactKB({
      uri,
      targetKB: Number(targetKB),
      format: 'JPEG',
      fileName: 'IMG_SINGLE'
    });
    await saveToHistory(processed);
    countResizeActionAndMaybeShowInterstitial(getIsPro());
    setQualityHint('iterative');
    setResult({before: processed.originalBytes, after: processed.finalBytes, outputUri: processed.outputUri});
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <PrimaryButton label="Select Image" onPress={pickImage} />
      <TextInput keyboardType="numeric" style={styles.input} value={targetKB} onChangeText={setTargetKB} placeholder="Target KB" />
      <TextInput keyboardType="numeric" style={styles.input} value={qualityHint} onChangeText={setQualityHint} placeholder="Quality" />
      <PrimaryButton label="Compress to Exact KB" onPress={process} />

      {uri ? <Image source={{uri}} style={styles.preview} /> : null}
      {result ? (
        <View style={styles.result}>
          <Text>Original: {(result.before / 1024).toFixed(1)} KB</Text>
          <Text>Final: {(result.after / 1024).toFixed(1)} KB</Text>
          <Image source={{uri: result.outputUri}} style={styles.preview} />
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {padding: 16, gap: 12, backgroundColor: '#fff'},
  input: {borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 10, paddingHorizontal: 12, height: 46},
  preview: {height: 220, borderRadius: 12, backgroundColor: '#F3F4F6'},
  result: {gap: 6, padding: 10, backgroundColor: '#F9FAFB', borderRadius: 10}
});
