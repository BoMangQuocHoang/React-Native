import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DeckCard from '../components/DeckCard';
import {
  DECK_CATEGORIES,
  LEARNER_PROFILE,
  VOCAB_DECKS,
} from '../data/flashcardsData';
import { COLORS, SHADOWS } from '../styles/theme';

export default function DeckSelectionScreen({
  deckProgress = {},
  onSelectDeck,
}) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const { totalMastered, totalCards } = useMemo(() => {
    let mastered = 0;
    let total = 0;
    VOCAB_DECKS.forEach((deck) => {
      total += deck.cards.length;
      const statusMap = deckProgress[deck.id] || {};
      mastered += Object.values(statusMap).filter((v) => v === 'mastered').length;
    });
    return { totalMastered: mastered, totalCards: total };
  }, [deckProgress]);

  const filteredDecks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return VOCAB_DECKS.filter((deck) => {
      const matchCategory =
        selectedCategory === 'all' || deck.category === selectedCategory;
      const matchQuery =
        !query ||
        deck.title.toLowerCase().includes(query) ||
        deck.subtitle.toLowerCase().includes(query) ||
        deck.categoryLabel.toLowerCase().includes(query);
      return matchCategory && matchQuery;
    });
  }, [selectedCategory, searchQuery]);

  const dailyGoalPercent = Math.min(
    Math.round((totalMastered / LEARNER_PROFILE.dailyGoal) * 100),
    100
  );

  const featuredDeck = VOCAB_DECKS[0];

  const renderHeader = () => (
    <View style={styles.headerBlock}>
      {/* Top Profile & Brand Bar */}
      <View style={styles.topBar}>
        <View style={styles.brandGroup}>
          <Text style={styles.eyebrow}>
            {LEARNER_PROFILE.appName.toUpperCase()} · {LEARNER_PROFILE.brandTitle.toUpperCase()}
          </Text>
          <Text style={styles.screenTitle}>Chọn bộ từ vựng</Text>
          <Text style={styles.learnerMeta}>
            {LEARNER_PROFILE.name} · {LEARNER_PROFILE.studentId}
          </Text>
        </View>

        <View style={styles.profileRight}>
          <View style={[styles.streakPill, SHADOWS.card]}>
            <Ionicons name="flame" size={15} color={COLORS.accent} />
            <Text style={styles.streakText}>{LEARNER_PROFILE.streakDays} ngày</Text>
          </View>
          <View style={[styles.avatarRing, SHADOWS.card]}>
            <Image source={LEARNER_PROFILE.avatar} style={styles.avatarImg} />
            <View style={styles.onlineDot} />
          </View>
        </View>
      </View>

      {/* Editorial Hero Banner */}
      <Pressable
        onPress={() => onSelectDeck(featuredDeck)}
        style={[styles.heroCard, SHADOWS.hero]}
      >
        <Image
          source={LEARNER_PROFILE.heroBanner}
          style={styles.heroImage}
          resizeMode="cover"
        />
        <View style={styles.heroScrim} />

        <View style={styles.heroContent}>
          <View style={styles.heroTopBadges}>
            <View style={styles.heroTag}>
              <Ionicons name="sparkles" size={12} color={COLORS.accentBright} />
              <Text style={styles.heroTagText}>MỤC TIÊU HÔM NAY</Text>
            </View>
            <View style={styles.heroCountPill}>
              <Text style={styles.heroCountText}>
                {totalMastered}/{totalCards} thẻ đã nhớ
              </Text>
            </View>
          </View>

          <Text style={styles.heroTitle}>
            Luyện tập tương tác với thẻ lật 3D mỗi ngày
          </Text>
          <Text style={styles.heroDesc}>
            Mục tiêu {LEARNER_PROFILE.dailyGoal} từ/ngày · Đã đạt {dailyGoalPercent}% lộ trình hôm nay
          </Text>

          <View style={styles.heroGoalTrack}>
            <View
              style={[styles.heroGoalFill, { width: `${dailyGoalPercent}%` }]}
            />
          </View>

          <View style={styles.heroBottomRow}>
            <View style={styles.heroCta}>
              <Text style={styles.heroCtaText}>Học bộ đề xuất</Text>
              <Ionicons name="arrow-forward" size={15} color={COLORS.surfaceDark} />
            </View>
            <Text style={styles.heroFeaturedName} numberOfLines={1}>
              {featuredDeck.title}
            </Text>
          </View>
        </View>
      </Pressable>

      {/* Search Bar */}
      <View style={[styles.searchBox, SHADOWS.card]}>
        <Ionicons name="search-outline" size={18} color={COLORS.inkMuted} />
        <TextInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Tìm bộ từ vựng (IELTS, Công sở, Du lịch...)"
          placeholderTextColor={COLORS.inkMuted}
          style={styles.searchInput}
        />
        {searchQuery.length > 0 ? (
          <Pressable onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={18} color={COLORS.inkMuted} />
          </Pressable>
        ) : null}
      </View>

      {/* Horizontal Category Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryList}
      >
        {DECK_CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <Pressable
              key={cat.id}
              onPress={() => setSelectedCategory(cat.id)}
              style={[
                styles.categoryChip,
                SHADOWS.card,
                isActive && styles.categoryChipActive,
              ]}
            >
              <Ionicons
                name={cat.icon}
                size={15}
                color={isActive ? COLORS.white : COLORS.inkSecondary}
              />
              <Text
                style={[
                  styles.categoryChipText,
                  isActive && styles.categoryChipTextActive,
                ]}
              >
                {cat.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {/* Section Header */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Bộ từ vựng tuyển chọn</Text>
        <View style={styles.sectionCountBadge}>
          <Text style={styles.sectionCountText}>{filteredDecks.length} bộ từ</Text>
        </View>
      </View>
    </View>
  );

  return (
    <FlatList
      data={filteredDecks}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.listContent}
      ListHeaderComponent={renderHeader}
      renderItem={({ item, index }) => {
        const statusMap = deckProgress[item.id] || {};
        const masteredCount = Object.values(statusMap).filter(
          (v) => v === 'mastered'
        ).length;
        const reviewCount = Object.values(statusMap).filter(
          (v) => v === 'review'
        ).length;

        return (
          <DeckCard
            deck={item}
            index={index}
            masteredCount={masteredCount}
            reviewCount={reviewCount}
            onPress={onSelectDeck}
          />
        );
      }}
      ListEmptyComponent={
        <View style={[styles.emptyBox, SHADOWS.card]}>
          <Ionicons name="book-outline" size={34} color={COLORS.inkMuted} />
          <Text style={styles.emptyTitle}>Không tìm thấy bộ từ phù hợp</Text>
          <Text style={styles.emptySub}>
            Hãy thử từ khóa khác hoặc chọn danh mục “Tất cả”.
          </Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 28,
  },
  headerBlock: {
    gap: 14,
    marginBottom: 14,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  brandGroup: {
    flex: 1,
  },
  eyebrow: {
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 0.9,
    color: COLORS.primary,
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: COLORS.ink,
    letterSpacing: -0.5,
    marginTop: 2,
  },
  learnerMeta: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.inkSecondary,
    marginTop: 2,
  },
  profileRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  streakPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: COLORS.accentSoft,
    borderWidth: 1,
    borderColor: COLORS.accentBorder,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  streakText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.accent,
  },
  avatarRing: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: COLORS.surface,
    position: 'relative',
    backgroundColor: COLORS.surfaceSoft,
  },
  avatarImg: {
    width: '100%',
    height: '100%',
    borderRadius: 22,
  },
  onlineDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: COLORS.mastered,
    borderWidth: 2,
    borderColor: COLORS.surface,
  },
  heroCard: {
    borderRadius: 24,
    overflow: 'hidden',
    height: 196,
    position: 'relative',
    backgroundColor: COLORS.surfaceDark,
  },
  heroImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  heroScrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(19, 27, 46, 0.72)',
  },
  heroContent: {
    flex: 1,
    padding: 18,
    justifyContent: 'space-between',
  },
  heroTopBadges: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  heroTagText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.7,
    color: COLORS.accentBright,
  },
  heroCountPill: {
    backgroundColor: 'rgba(5, 150, 105, 0.28)',
    borderWidth: 1,
    borderColor: 'rgba(167, 243, 208, 0.4)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  heroCountText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.white,
  },
  heroTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.white,
    lineHeight: 24,
    letterSpacing: -0.2,
  },
  heroDesc: {
    fontSize: 12,
    fontWeight: '600',
    color: '#CBD5E1',
  },
  heroGoalTrack: {
    height: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    overflow: 'hidden',
  },
  heroGoalFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: COLORS.accentBright,
  },
  heroBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  heroCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.white,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 11,
  },
  heroCtaText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: COLORS.surfaceDark,
  },
  heroFeaturedName: {
    flex: 1,
    fontSize: 12,
    fontWeight: '700',
    color: '#E2E8F0',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    backgroundColor: COLORS.surface,
    borderRadius: 15,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  searchInput: {
    flex: 1,
    fontSize: 13.5,
    color: COLORS.ink,
    paddingVertical: 0,
  },
  categoryList: {
    gap: 8,
    paddingVertical: 2,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.surface,
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  categoryChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  categoryChipText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.inkSecondary,
  },
  categoryChipTextActive: {
    color: COLORS.white,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.ink,
  },
  sectionCountBadge: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
  },
  sectionCountText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: COLORS.primary,
  },
  emptyBox: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 6,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.ink,
    marginTop: 4,
  },
  emptySub: {
    fontSize: 13,
    color: COLORS.inkSecondary,
    textAlign: 'center',
  },
});
