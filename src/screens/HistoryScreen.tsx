import React, {useEffect, useState} from 'react';
import {FlatList, Image, StyleSheet, Text, View} from 'react-native';
import Share from 'react-native-share';
import {PrimaryButton} from '../components/PrimaryButton';
import {getHistory, removeHistoryItem} from '../storage/historyStorage';
import {ResizeResult} from '../types';

export function HistoryScreen() {
  const [items, setItems] = useState<ResizeResult[]>([]);

  const load = async () => setItems(await getHistory());
  useEffect(() => {
    load();
  }, []);

  return (
    <FlatList
      contentContainerStyle={styles.container}
      data={items}
      keyExtractor={item => item.outputUri}
      renderItem={({item}) => (
        <View style={styles.card}>
          <Image source={{uri: item.outputUri}} style={styles.thumb} />
          <Text>Final: {(item.finalBytes / 1024).toFixed(1)} KB</Text>
          <PrimaryButton label="Share" onPress={() => Share.open({url: item.outputUri})} />
          <PrimaryButton
            label="Delete"
            onPress={async () => {
              await removeHistoryItem(item.outputUri);
              load();
            }}
          />
        </View>
      )}
      ListEmptyComponent={<Text>No history yet</Text>}
    />
  );
}

const styles = StyleSheet.create({
  container: {padding: 16, gap: 12, backgroundColor: '#fff'},
  card: {padding: 12, borderRadius: 12, borderWidth: 1, borderColor: '#E5E7EB', gap: 8},
  thumb: {height: 140, borderRadius: 8, backgroundColor: '#F3F4F6'}
});
