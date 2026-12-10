import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { PLACES, TRAVELER_PROFILE } from '../data/places';
import { COLORS, SHADOWS } from '../styles/theme';

const ProfileScreen = ({ navigation, savedIds }) => {
  const savedPlaces = PLACES.filter((p) => savedIds.includes(p.id));

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.profileCard, SHADOWS.hero]}>
        <View style={styles.topRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{TRAVELER_PROFILE.initials}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.badge}>TÀI KHOẢN CÁ NHÂN · MultiScreenApp</Text>
            <Text style={styles.name}>{TRAVELER_PROFILE.fullName}</Text>
            <Text style={styles.sub}>
              {TRAVELER_PROFILE.studentId} · Lớp {TRAVELER_PROFILE.className}
            </Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCell}>
            <Text style={styles.statVal}>{PLACES.length}</Text>
            <Text style={styles.statLbl}>Điểm đến</Text>
          </View>
          <View style={styles.statCell}>
            <Text style={styles.statVal}>{savedPlaces.length}</Text>
            <Text style={styles.statLbl}>Đã lưu</Text>
          </View>
          <View style={styles.statCell}>
            <Text style={styles.statVal}>3</Text>
            <Text style={styles.statLbl}>Miền VN</Text>
          </View>
        </View>
      </View>

      <Text style={styles.sectionTitle}>
        ĐỊA ĐIỂM ĐÃ LƯU ({savedPlaces.length})
      </Text>

      {savedPlaces.length === 0 ? (
        <View style={[styles.emptyCard, SHADOWS.card]}>
          <Text style={styles.emptyText}>
            Chưa có địa điểm nào được lưu. Hãy bấm ♡ trên ảnh để lưu lại nhé!
          </Text>
        </View>
      ) : (
        savedPlaces.map((place) => (
          <TouchableOpacity
            key={place.id}
            style={[styles.savedRow, SHADOWS.card]}
            onPress={() => navigation.navigate('Detail', { place })}
          >
            <Image
              source={place.image}
              style={styles.savedImg}
              resizeMode="cover"
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.savedTitle}>{place.name}</Text>
              <Text style={styles.savedMeta}>
                📍 {place.province} · ★ {place.rating}
              </Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        ))
      )}
    </ScrollView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  content: {
    paddingTop: 44,
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  profileCard: {
    backgroundColor: COLORS.navyDark,
    borderRadius: 22,
    padding: 18,
    marginBottom: 20,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: COLORS.navyMid,
    borderWidth: 2,
    borderColor: COLORS.sunset,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
  },
  badge: {
    color: '#FDA4AF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.7,
    marginBottom: 3,
  },
  name: {
    color: '#FFFFFF',
    fontSize: 18.5,
    fontWeight: '900',
  },
  sub: {
    color: '#CBD5E1',
    fontSize: 12,
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  statCell: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  statVal: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
  },
  statLbl: {
    color: '#CBD5E1',
    fontSize: 11,
    marginTop: 2,
  },
  sectionTitle: {
    color: COLORS.inkMuted,
    fontSize: 11.5,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 10,
  },
  emptyCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  emptyText: {
    color: COLORS.inkMuted,
    fontSize: 13,
    textAlign: 'center',
  },
  savedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 12,
  },
  savedImg: {
    width: 64,
    height: 52,
    borderRadius: 11,
  },
  savedTitle: {
    color: COLORS.ink,
    fontSize: 14.5,
    fontWeight: '900',
  },
  savedMeta: {
    color: COLORS.inkSecondary,
    fontSize: 11.5,
    marginTop: 2,
  },
  chevron: {
    color: COLORS.inkMuted,
    fontSize: 22,
    fontWeight: '700',
  },
});
