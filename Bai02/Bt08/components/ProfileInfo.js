import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SHADOWS } from '../styles/theme';

const ProfileInfo = ({
  profile,
  favoritesCount = 0,
  visitedCount = 0,
}) => {
  return (
    <View style={[styles.card, SHADOWS.elevated]}>
      <View style={styles.heroBand}>
        <View style={styles.tierPill}>
          <Ionicons name="ribbon" size={13} color="#FDE68A" />
          <Text style={styles.tierText}>{profile.tier}</Text>
        </View>
        <Text style={styles.memberId}>MSSV: {profile.studentId}</Text>
      </View>

      <View style={styles.profileRow}>
        <View style={styles.avatarRing}>
          <Image source={profile.avatar} style={styles.avatar} />
          <View style={styles.verifiedBadge}>
            <Ionicons name="checkmark" size={11} color="#FFFFFF" />
          </View>
        </View>

        <View style={styles.identityCol}>
          <Text style={styles.fullName}>{profile.fullName}</Text>
          <Text style={styles.handle}>
            {profile.handle} · {profile.className}
          </Text>
          <View style={styles.locationRow}>
            <Ionicons name="location-sharp" size={13} color={COLORS.primary} />
            <Text style={styles.locationText}>{profile.location}</Text>
          </View>
        </View>
      </View>

      <Text style={styles.bio}>{profile.bio}</Text>

      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{favoritesCount}</Text>
          <Text style={styles.statLabel}>Yêu thích</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{visitedCount}</Text>
          <Text style={styles.statLabel}>Đã ghé thăm</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{profile.reviewsCount}</Text>
          <Text style={styles.statLabel}>Đánh giá</Text>
        </View>
      </View>

      <View style={styles.badgesWrap}>
        {profile.badges.map((badge) => (
          <View key={badge} style={styles.badgeItem}>
            <Ionicons name="compass-outline" size={12} color={COLORS.primary} />
            <Text style={styles.badgeItemText}>{badge}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
    marginBottom: 18,
  },
  heroBand: {
    backgroundColor: COLORS.primaryDark,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tierPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tierText: {
    color: '#FEF3C7',
    fontSize: 11,
    fontWeight: '800',
    marginLeft: 5,
  },
  memberId: {
    color: '#B3DCD6',
    fontSize: 11,
    fontWeight: '700',
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  avatarRing: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 3,
    borderColor: COLORS.primary,
    padding: 2,
    position: 'relative',
    backgroundColor: COLORS.surface,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 34,
  },
  verifiedBadge: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: COLORS.primary,
    borderWidth: 2,
    borderColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  identityCol: {
    flex: 1,
    marginLeft: 14,
  },
  fullName: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.ink,
    letterSpacing: -0.3,
  },
  handle: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.inkMuted,
    marginTop: 2,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  locationText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
    marginLeft: 4,
  },
  bio: {
    paddingHorizontal: 16,
    marginTop: 14,
    fontSize: 13,
    lineHeight: 20,
    color: COLORS.inkSecondary,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.canvas,
    borderRadius: 16,
    marginHorizontal: 16,
    marginTop: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.ink,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.inkMuted,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 26,
    backgroundColor: COLORS.border,
  },
  badgesWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 16,
  },
  badgeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primarySoft,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginRight: 8,
    marginBottom: 8,
  },
  badgeItemText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primaryDark,
    marginLeft: 5,
  },
});

export default ProfileInfo;
