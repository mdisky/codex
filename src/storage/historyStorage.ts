import AsyncStorage from '@react-native-async-storage/async-storage';
import {ResizeResult} from '../types';
import {HISTORY_LIMIT} from '../constants/presets';

const KEY = 'photo_resizer_history';

export async function getHistory(): Promise<ResizeResult[]> {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? (JSON.parse(raw) as ResizeResult[]) : [];
}

export async function saveToHistory(item: ResizeResult): Promise<void> {
  const prev = await getHistory();
  const next = [item, ...prev].slice(0, HISTORY_LIMIT);
  await AsyncStorage.setItem(KEY, JSON.stringify(next));
}

export async function removeHistoryItem(outputUri: string): Promise<void> {
  const prev = await getHistory();
  await AsyncStorage.setItem(KEY, JSON.stringify(prev.filter(x => x.outputUri !== outputUri)));
}
