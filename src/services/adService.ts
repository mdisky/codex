import mobileAds, {BannerAd, BannerAdSize, InterstitialAd, TestIds, AdEventType} from 'react-native-google-mobile-ads';

const interstitial = InterstitialAd.createForAdRequest(__DEV__ ? TestIds.INTERSTITIAL : 'ca-app-pub-xxx/yyy');
let actionCount = 0;

export async function initializeAds(): Promise<void> {
  await mobileAds().initialize();
  interstitial.load();
}

export function countResizeActionAndMaybeShowInterstitial(isPro: boolean): void {
  if (isPro) {
    return;
  }
  actionCount += 1;
  if (actionCount % 2 === 0) {
    interstitial.addAdEventListener(AdEventType.LOADED, () => interstitial.show());
    interstitial.load();
  }
}

export {BannerAd, BannerAdSize, TestIds};
