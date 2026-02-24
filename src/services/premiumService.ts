import {initConnection, purchaseUpdatedListener, getAvailablePurchases, requestPurchase} from 'react-native-iap';
import {PRO_PRODUCT_ID} from '../constants/presets';

let isPro = false;

export async function setupIap(): Promise<void> {
  await initConnection();
  const purchases = await getAvailablePurchases();
  isPro = purchases.some(p => p.productId === PRO_PRODUCT_ID);
  purchaseUpdatedListener(async purchase => {
    if (purchase.productId === PRO_PRODUCT_ID) {
      isPro = true;
    }
  });
}

export function getIsPro(): boolean {
  return isPro;
}

export async function buyPro(): Promise<void> {
  await requestPurchase({sku: PRO_PRODUCT_ID});
}
