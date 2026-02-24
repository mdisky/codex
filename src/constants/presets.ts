import {ResizePreset} from '../types';

export const GOVT_PRESETS: ResizePreset[] = [
  {id: '50kb', title: '50 KB', targetKB: 50},
  {id: '100kb', title: '100 KB', targetKB: 100},
  {id: '200kb', title: '200 KB', targetKB: 200},
  {id: 'passport', title: 'Passport 3.5×4.5 cm', width: 413, height: 531, targetKB: 100},
  {id: 'signature', title: 'Signature', width: 600, height: 200, targetKB: 50}
];

export const HISTORY_LIMIT = 30;
export const FREE_BATCH_LIMIT = 5;
export const PRO_PRODUCT_ID = 'photo_resizer_pro_unlock';
export const OUTPUT_FOLDER = 'PhotoResizerKB';
