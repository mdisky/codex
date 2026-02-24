import React, {useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {launchImageLibrary} from 'react-native-image-picker';
import {PrimaryButton} from '../components/PrimaryButton';
import {compressToExactKB} from '../services/imageProcessor';
import {FREE_BATCH_LIMIT} from '../constants/presets';
import {getIsPro} from '../services/premiumService';
import {saveToHistory} from '../storage/historyStorage';

export function BatchResizeScreen() {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('');

  const runBatch = async () => {
    const isPro = getIsPro();
    const picker = await launchImageLibrary({mediaType: 'photo', selectionLimit: isPro ? 0 : FREE_BATCH_LIMIT});
    const assets = picker.assets ?? [];
    const allowed = isPro ? assets : assets.slice(0, FREE_BATCH_LIMIT);

    for (let i = 0; i < allowed.length; i += 1) {
      const item = allowed[i];
      if (!item.uri) continue;
      const out = await compressToExactKB({
        uri: item.uri,
        targetKB: 100,
        format: 'JPEG',
        fileName: `IMG_${i + 1}`
      });
      await saveToHistory(out);
      setProgress((i + 1) / Math.max(allowed.length, 1));
      setStatus(`Processed ${i + 1}/${allowed.length}`);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.note}>Free limit: {FREE_BATCH_LIMIT} images. Pro unlock removes limit and enables ZIP export.</Text>
      <PrimaryButton label="Select Multiple Images" onPress={runBatch} />
      <View style={styles.barWrap}>
        <View style={[styles.bar, {width: `${Math.floor(progress * 100)}%`}]} />
      </View>
      <Text>{status}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {padding: 16, gap: 12, backgroundColor: '#fff'},
  note: {color: '#374151'},
  barWrap: {height: 12, borderRadius: 10, backgroundColor: '#E5E7EB', overflow: 'hidden'},
  bar: {height: 12, backgroundColor: '#16A34A'}
});
