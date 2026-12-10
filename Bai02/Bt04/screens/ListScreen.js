import React, { useMemo, useState } from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import PlaceCard from '../components/PlaceCard';
import { PLACES, REGIONS } from '../data/places';
import { COLORS, SHADOWS } from '../styles/theme';

const ListScreen = ({ navigation, savedIds, onToggleSave }) => {
  const [searchText, setSearchText] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('Tất cả');

  const filteredPlaces = useMemo(() => {
    const kw = searchText.trim().toLowerCase();
    return PLACES.filter((p) => {
      const matchRegion =
        selectedRegion === 'Tất cả' || p.region === selectedRegion;
      const matchKw =
        !kw ||
        p.name.toLowerCase().includes(kw) ||
        p.province.toLowerCase().includes(kw) ||
        p.summary.toLowerCase().includes(kw);
      return matchRegion && matchKw;
    });
  }, [searchText, selectedRegion]);

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>Danh sách điểm đến</Text>
        <Text style={styles.subtitle}>
          Chọn một địa điểm để mở màn hình chi tiết (DetailScreen)
        </Text>

        <View style={[styles.searchBox, SHADOWS.card]}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            value={searchText}
            onChangeText={setSearchText}
            placeholder="Tìm Hạ Long, Hội An, Đà Lạt, Sa Pa..."
            placeholderTextColor={COLORS.inkMuted}
          />
          {searchText.length > 0 && (
            <TouchableOpacity onPress={() => setSearchText('')}>
              <Text style={styles.clearBtn}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {REGIONS.map((region) => {
            const active = selectedRegion === region;
            return (
              <TouchableOpacity
                key={region}
                style={[styles.chip, active && styles.chipActive]}
                onPress={() => setSelectedRegion(region)}
              >
                <Text
                  style={[styles.chipText, active && styles.chipTextActive]}
                >
                  {region}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <FlatList
        data={filteredPlaces}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <PlaceCard
            place={item}
            isSaved={savedIds.includes(item.id)}
            onPress={(place) => navigation.navigate('Detail', { place })}
            onToggleSave={onToggleSave}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>
              Không tìm thấy điểm đến phù hợp.
            </Text>
          </View>
        }
      />
    </View>
  );
};

export default ListScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  header: {
    paddingTop: 44,
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  title: {
    color: COLORS.ink,
    fontSize: 22,
    fontWeight: '900',
  },
  subtitle: {
    color: COLORS.inkSecondary,
    fontSize: 12.5,
    marginTop: 3,
    marginBottom: 12,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 42,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  searchIcon: {
    fontSize: 14,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: COLORS.ink,
    fontSize: 13.5,
  },
  clearBtn: {
    color: COLORS.inkMuted,
    fontSize: 14,
    fontWeight: '700',
    paddingLeft: 8,
  },
  filterRow: {
    gap: 8,
    paddingTop: 12,
    paddingBottom: 4,
  },
  chip: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
  },
  chipActive: {
    backgroundColor: COLORS.navyDark,
    borderColor: COLORS.navyDark,
  },
  chipText: {
    color: COLORS.inkSecondary,
    fontSize: 12,
    fontWeight: '700',
  },
  chipTextActive: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 20,
  },
  emptyBox: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    color: COLORS.inkMuted,
    fontSize: 14,
    fontWeight: '600',
  },
});
