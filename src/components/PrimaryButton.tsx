import React from 'react';
import {Pressable, StyleSheet, Text} from 'react-native';

type Props = {label: string; onPress: () => void};

export function PrimaryButton({label, onPress}: Props) {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#16A34A',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center'
  },
  label: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700'
  }
});
