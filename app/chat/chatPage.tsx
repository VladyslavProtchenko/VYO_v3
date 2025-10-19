import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { typography } from '../../styles/globalStyles';

export default function ChatPage() {
  return (
    <View style={styles.container}>
      <Text style={[typography.h1, styles.title]}>Chat</Text>
      <Text style={typography.p}>Your chat</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 24,
  },
  title: {
    marginBottom: 16,
  },
});