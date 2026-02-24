import RNFS from 'react-native-fs';
import ImageResizer from 'react-native-image-resizer';
import {Platform} from 'react-native';
import {OUTPUT_FOLDER} from '../constants/presets';
import {ResizeResult} from '../types';

type ProcessInput = {
  uri: string;
  targetKB: number;
  width?: number;
  height?: number;
  percentage?: number;
  format: 'JPEG' | 'PNG' | 'WEBP';
  fileName: string;
};

function outputPath(fileName: string): string {
  const base = Platform.OS === 'android' ? RNFS.PicturesDirectoryPath : RNFS.DocumentDirectoryPath;
  return `${base}/${OUTPUT_FOLDER}/${fileName}`;
}

export async function ensureOutputFolder(): Promise<void> {
  const base = Platform.OS === 'android' ? RNFS.PicturesDirectoryPath : RNFS.DocumentDirectoryPath;
  const dir = `${base}/${OUTPUT_FOLDER}`;
  const exists = await RNFS.exists(dir);
  if (!exists) {
    await RNFS.mkdir(dir);
  }
}

export async function compressToExactKB(input: ProcessInput): Promise<ResizeResult> {
  await ensureOutputFolder();
  const originalStat = await RNFS.stat(input.uri.replace('file://', ''));
  const originalBytes = Number(originalStat.size);

  const resizeScale = input.percentage ? input.percentage / 100 : 1;
  const baseWidth = Math.max(Math.floor((input.width ?? 1600) * resizeScale), 128);
  const baseHeight = Math.max(Math.floor((input.height ?? 1600) * resizeScale), 128);

  let quality = 90;
  let bestUri = input.uri;
  let bestBytes = originalBytes;

  for (let i = 0; i < 10; i += 1) {
    const resized = await ImageResizer.createResizedImage(input.uri, baseWidth, baseHeight, input.format, quality, 0, undefined, false, {
      mode: 'contain',
      onlyScaleDown: true
    });
    const stat = await RNFS.stat(resized.path);
    const size = Number(stat.size);
    if (size <= input.targetKB * 1024) {
      bestUri = resized.path;
      bestBytes = size;
      break;
    }

    if (size < bestBytes) {
      bestUri = resized.path;
      bestBytes = size;
    }
    quality -= 8;
  }

  const finalName = `${input.fileName}_${Date.now()}.${input.format.toLowerCase() === 'jpeg' ? 'jpg' : input.format.toLowerCase()}`;
  const destination = outputPath(finalName);
  await RNFS.copyFile(bestUri.replace('file://', ''), destination);

  return {
    inputUri: input.uri,
    outputUri: `file://${destination}`,
    originalBytes,
    finalBytes: bestBytes,
    width: baseWidth,
    height: baseHeight,
    mime: input.format === 'PNG' ? 'image/png' : input.format === 'WEBP' ? 'image/webp' : 'image/jpeg',
    createdAt: Date.now()
  };
}
