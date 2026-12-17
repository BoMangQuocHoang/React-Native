import React, { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { DESTINATIONS } from '../data/destinations';
import { useTravel } from '../context/TravelContext';
import { COLORS, SHADOWS } from '../styles/theme';

const DestinationDetailScreen = ({ navigation, route }) => {
  const destination = route?.params?.destination || DESTINATIONS[0];
  const {
    isFavorite,
    isVisited,
    toggleFavorite,
    toggleVisited,
    formatPrice,
  } = useTravel();

  const [planned, setPlanned] = useState(false);

  const favorited = isFavorite(destination.id);
  const visited = isVisited(destination.id);

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Image */}
        <View style={styles.heroWrap}>
          <Image
            source={destination.image}
            style={styles.heroImage}
            resizeMode="cover"
          />

          <View style={styles.heroTopActions}>
            <Pressable
              onPress={() => navigation.goBack()}
              style={({ pressed }) => [
                styles.circleBtn,
                pressed && styles.pressed,
              ]}
            >
              <Ionicons name="arrow-back" size={20} color={COLORS.ink} />
            </Pressable>

            <Pressable
              onPress={() => toggleFavorite(destination.id)}
              style={({ pressed }) => [
                styles.circleBtn,
                favorited && styles.heartActiveBtn,
                pressed && styles.pressed,
              ]}
            >
              <Ionicons
                name={favorited ? 'heart' : 'heart-outline'}
                size={20}
                color={favorited ? COLORS.heart : COLORS.ink}
              />
            </Pressable>
          </View>

          <View style={styles.heroBottomBadgeRow}>
            <View style={styles.ratingBadge}>
              <Ionicons name="star" size={13} color="#FBBF24" />
              <Text style={styles.ratingBadgeText}>
                {destination.rating} ({destination.reviews} đánh giá)
              </Text>
            </View>

            <Pressable
              onPress={() => toggleVisited(destination.id)}
              style={[styles.visitedPill, visited && styles.visitedPillActive]}
            >
              <Ionicons
                name={visited ? 'checkmark-circle' : 'flag-outline'}
                size={13}
                color="#FFFFFF"
              />
              <Text style={styles.visitedText}>
                {visited ? 'Đã ghé thăm' : 'Đánh dấu đã đi'}
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Main Content */}
        <View style={styles.body}>
          <View style={styles.tagsRow}>
            <View style={styles.categoryChip}>
              <Text style={styles.categoryText}>{destination.category}</Text>
            </View>
            <View style={styles.regionChip}>
              <Text style={styles.regionText}>{destination.region}</Text>
            </View>
            <View style={styles.badgeChip}>
              <Text style={styles.badgeText}>{destination.badge}</Text>
            </View>
          </View>

          <Text style={styles.title}>{destination.name}</Text>
          <View style={styles.locationRow}>
            <Ionicons name="location-sharp" size={15} color={COLORS.accent} />
            <Text style={styles.locationText}>{destination.location}</Text>
          </View>

          {/* 3-Column Info Strip */}
          <View style={[styles.infoGrid, SHADOWS.card]}>
            <View style={styles.infoCell}>
              <Ionicons name="time-outline" size={18} color={COLORS.primary} />
              <Text style={styles.infoLabel}>Thời lượng</Text>
              <Text style={styles.infoValue}>{destination.duration}</Text>
            </View>
            <View style={styles.infoDivider} />
            <View style={styles.infoCell}>
              <Ionicons name="calendar-outline" size={18} color={COLORS.primary} />
              <Text style={styles.infoLabel}>Mùa đẹp nhất</Text>
              <Text style={styles.infoValue} numberOfLines={1}>
                {destination.bestSeason}
              </Text>
            </View>
            <View style={styles.infoDivider} />
            <View style={styles.infoCell}>
              <Ionicons name="sunny-outline" size={18} color={COLORS.accent} />
              <Text style={styles.infoLabel}>Thời tiết</Text>
              <Text style={styles.infoValue} numberOfLines={1}>
                {destination.weather}
              </Text>
            </View>
          </View>

          {/* Description */}
          <Text style={styles.sectionLabel}>GIỚI THIỆU ĐIỂM ĐẾN</Text>
          <Text style={styles.description}>{destination.description}</Text>

          {/* Highlights */}
          <Text style={styles.sectionLabel}>TRẢI NGHIỆM NỔI BẬT</Text>
          <View style={[styles.cardBox, SHADOWS.card]}>
            {destination.highlights.map((item, index) => (
              <View
                key={item}
                style={[
                  styles.listItem,
                  index < destination.highlights.length - 1 && styles.listItemGap,
                ]}
              >
                <Ionicons
                  name="checkmark-circle"
                  size={18}
                  color={COLORS.primary}
                />
                <Text style={styles.listItemText}>{item}</Text>
              </View>
            ))}
          </View>

          {/* Itinerary */}
          <Text style={styles.sectionLabel}>LỊCH TRÌNH GỢI Ý</Text>
          <View style={[styles.cardBox, SHADOWS.card]}>
            {destination.itinerary.map((step, index) => (
              <View
                key={step}
                style={[
                  styles.itineraryRow,
                  index < destination.itinerary.length - 1 && styles.listItemGap,
                ]}
              >
                <View style={styles.stepDot}>
                  <Text style={styles.stepNum}>{index + 1}</Text>
                </View>
                <Text style={styles.listItemText}>{step}</Text>
              </View>
            ))}
          </View>

          {planned ? (
            <View style={styles.plannedBanner}>
              <Ionicons name="checkmark-done-circle" size={20} color={COLORS.success} />
              <Text style={styles.plannedText}>
                Đã thêm "{destination.name}" vào kế hoạch chuyến đi của bạn!
              </Text>
            </View>
          ) : null}
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={[styles.bottomBar, SHADOWS.elevated]}>
        <View>
          <Text style={styles.priceCaption}>Chi phí dự kiến / khách</Text>
          <Text style={styles.priceMain}>{formatPrice(destination.priceVND)}</Text>
        </View>

        <View style={styles.actionRow}>
          <Pressable
            onPress={() => toggleFavorite(destination.id)}
            style={({ pressed }) => [
              styles.favOutlineBtn,
              favorited && styles.favFilledBtn,
              pressed && styles.pressed,
            ]}
          >
            <Ionicons
              name={favorited ? 'heart' : 'heart-outline'}
              size={18}
              color={favorited ? '#FFFFFF' : COLORS.heart}
            />
          </Pressable>

          <Pressable
            onPress={() => setPlanned((prev) => !prev)}
            style={({ pressed }) => [
              styles.planBtn,
              planned && styles.planBtnDone,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.planBtnText}>
              {planned ? 'Đã lên kế hoạch ✓' : 'Lên kế hoạch đi →'}
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.canvas,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  heroWrap: {
    height: 300,
    width: '100%',
    position: 'relative',
    backgroundColor: COLORS.surfaceMuted,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroTopActions: {
    position: 'absolute',
    top: 46,
    left: 18,
    right: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  circleBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.14,
    shadowRadius: 8,
    elevation: 4,
  },
  heartActiveBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: COLORS.heartBorder,
  },
  pressed: {
    transform: [{ scale: 0.94 }],
  },
  heroBottomBadgeRow: {
    position: 'absolute',
    bottom: 14,
    left: 18,
    right: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(17, 28, 27, 0.8)',
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 6,
  },
  ratingBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 5,
  },
  visitedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(17, 28, 27, 0.72)',
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 6,
  },
  visitedPillActive: {
    backgroundColor: COLORS.success,
  },
  visitedText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    marginLeft: 5,
  },
  body: {
    paddingHorizontal: 18,
    paddingTop: 18,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 10,
  },
  categoryChip: {
    backgroundColor: COLORS.primarySoft,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginRight: 8,
  },
  categoryText: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: '800',
  },
  regionChip: {
    backgroundColor: COLORS.surfaceMuted,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginRight: 8,
  },
  regionText: {
    color: COLORS.inkSecondary,
    fontSize: 11,
    fontWeight: '700',
  },
  badgeChip: {
    backgroundColor: COLORS.accentSoft,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: {
    color: COLORS.accent,
    fontSize: 11,
    fontWeight: '800',
  },
  title: {
    fontSize: 25,
    fontWeight: '800',
    color: COLORS.ink,
    letterSpacing: -0.4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
    marginBottom: 16,
  },
  locationText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.inkSecondary,
    marginLeft: 5,
  },
  infoGrid: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 14,
    marginBottom: 20,
  },
  infoCell: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  infoLabel: {
    fontSize: 10,
    color: COLORS.inkMuted,
    fontWeight: '700',
    marginTop: 5,
  },
  infoValue: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.ink,
    marginTop: 2,
  },
  infoDivider: {
    width: 1,
    backgroundColor: COLORS.border,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    color: COLORS.inkMuted,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.inkSecondary,
    marginBottom: 20,
  },
  cardBox: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 15,
    marginBottom: 20,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  itineraryRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  listItemGap: {
    marginBottom: 12,
  },
  listItemText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.ink,
    marginLeft: 10,
    fontWeight: '500',
  },
  stepDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  stepNum: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.primary,
  },
  plannedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.successSoft,
    borderRadius: 14,
    padding: 13,
    marginBottom: 8,
  },
  plannedText: {
    flex: 1,
    marginLeft: 8,
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.success,
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  priceCaption: {
    fontSize: 11,
    color: COLORS.inkMuted,
    fontWeight: '600',
  },
  priceMain: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.primary,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  favOutlineBtn: {
    width: 46,
    height: 46,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: COLORS.heartBorder,
    backgroundColor: COLORS.heartSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  favFilledBtn: {
    backgroundColor: COLORS.heart,
    borderColor: COLORS.heart,
  },
  planBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 13,
  },
  planBtnDone: {
    backgroundColor: COLORS.success,
  },
  planBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
});

export default DestinationDetailScreen;
