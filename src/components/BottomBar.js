import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';

const tabs = [
  { key: 'Home', icon: 'home-outline', activeIcon: 'home' },
  { key: 'Search', icon: 'search-outline', activeIcon: 'search' },
  { key: 'Library', icon: 'albums-outline', activeIcon: 'albums' },
];

export default function BottomBar({ activeTab, onSelect }) {
  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const active = activeTab === tab.key;
        return (
          <Pressable key={tab.key} accessibilityRole="button" onPress={() => onSelect(tab.key)} style={styles.tab}>
            <Ionicons name={active ? tab.activeIcon : tab.icon} size={23} color={active ? colors.text : colors.subtle} />
            <Text style={[styles.label, active && styles.activeLabel]}>{tab.key}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { height: 62, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', backgroundColor: '#080D0A', borderTopWidth: 1, borderTopColor: '#1A251E', paddingBottom: 2 },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 3, height: '100%' },
  label: { color: colors.subtle, fontSize: 10, fontWeight: '600' },
  activeLabel: { color: colors.text },
});
