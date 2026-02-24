import React, {useEffect} from 'react';
import {NavigationContainer, DefaultTheme, DarkTheme} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useColorScheme, View, StyleSheet} from 'react-native';
import {HomeScreen} from './src/screens/HomeScreen';
import {SingleResizeScreen} from './src/screens/SingleResizeScreen';
import {BatchResizeScreen} from './src/screens/BatchResizeScreen';
import {HistoryScreen} from './src/screens/HistoryScreen';
import {SettingsScreen} from './src/screens/SettingsScreen';
import {PremiumScreen} from './src/screens/PremiumScreen';
import {RootStackParamList} from './src/types';
import {initializeAds, BannerAd, BannerAdSize, TestIds} from './src/services/adService';
import {setupIap, getIsPro} from './src/services/premiumService';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const scheme = useColorScheme();

  useEffect(() => {
    setupIap();
    initializeAds();
  }, []);

  const isPro = getIsPro();

  return (
    <View style={styles.root}>
      <NavigationContainer theme={scheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack.Navigator>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="SingleResize" component={SingleResizeScreen} options={{title: 'Single Resize'}} />
          <Stack.Screen name="BatchResize" component={BatchResizeScreen} options={{title: 'Batch Resize'}} />
          <Stack.Screen name="History" component={HistoryScreen} />
          <Stack.Screen name="Settings" component={SettingsScreen} />
          <Stack.Screen name="Premium" component={PremiumScreen} options={{title: 'Upgrade'}} />
        </Stack.Navigator>
      </NavigationContainer>
      {!isPro ? <BannerAd unitId={TestIds.BANNER} size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({root: {flex: 1, backgroundColor: '#fff'}});
