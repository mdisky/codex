export type RootStackParamList = {
  Home: undefined;
  SingleResize: undefined;
  BatchResize: undefined;
  History: undefined;
  Settings: undefined;
  Premium: undefined;
};

export type ResizePreset = {
  id: string;
  title: string;
  targetKB?: number;
  width?: number;
  height?: number;
  percentage?: number;
};

export type ResizeResult = {
  inputUri: string;
  outputUri: string;
  originalBytes: number;
  finalBytes: number;
  width: number;
  height: number;
  mime: 'image/jpeg' | 'image/png' | 'image/webp';
  createdAt: number;
};
