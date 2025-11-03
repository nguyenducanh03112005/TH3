import React from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import { Link } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Text style={styles.title}>Cài đặt</Text>
      
      <Link href="/jobs" asChild>
        <Pressable style={styles.menuItem}>
          <Ionicons name="briefcase-outline" size={24} color="#444" />
          <Text style={styles.menuItemText}>Quản lý Công việc</Text>
          <Ionicons name="chevron-forward" size={22} color="#ccc" />
        </Pressable>
      </Link>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f7',
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ccc',
  },
  menuItemText: {
    flex: 1,
    marginLeft: 15,
    fontSize: 17,
  },
});
