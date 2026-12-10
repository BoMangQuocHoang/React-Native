import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { resolveStoryCover } from '../data/stories';
import { SHADOWS } from '../styles/theme';

/**
 * Banner truyện nổi bật sử dụng Flexbox 2 cột, Drop Shadow và phép biến đổi transform.
 */
const FeaturedBanner = ({ story, theme, onPressPlay }) => {
  if (!story) return null;

  const coverSource = resolveStoryCover(story);
  const firstChapter = story.chapters?.[0];

  return (
    <View
      style={[
        styles.banner,
        SHADOWS.card,
        { backgroundColor: theme.surface, borderColor: theme.border },
      ]}
    >
      <View style={styles.coverStage}>
        <View
          style={[
            styles.backCard,
            {
              backgroundColor: theme.surfaceAlt,
              borderColor: theme.accentBorder,
            },
          ]}
        />
        <Image source={coverSource} style={styles.cover} resizeMode="cover" />
      </View>

      <View style={styles.infoCol}>
        <View style={[styles.hotPill, { backgroundColor: theme.accentSoft }]}>
          <Text style={[styles.hotText, { color: theme.accent }]}>
            🔥 ĐỀ XUẤT HÔM NAY · V2
          </Text>
        </View>

        <Text style={[styles.title, { color: theme.text }]} numberOfLines={1}>
          {story.title}
        </Text>
        <Text style={[styles.meta, { color: theme.textMuted }]} numberOfLines={1}>
          {story.author} · {story.narrator}
        </Text>
        <Text
          style={[styles.excerpt, { color: theme.textSubtle }]}
          numberOfLines={2}
        >
          {firstChapter?.excerpt}
        </Text>

        <TouchableOpacity
          style={[styles.playCta, { backgroundColor: theme.accent }]}
          activeOpacity={0.85}
          onPress={() => onPressPlay(story)}
        >
          <Text style={styles.playCtaText}>▶ Nghe ngay</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default FeaturedBanner;

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    gap: 14,
    alignItems: 'center',
    marginBottom: 14,
  },
  coverStage: {
    width: 84,
    height: 114,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backCard: {
    position: 'absolute',
    width: 74,
    height: 104,
    borderRadius: 12,
    borderWidth: 1,
    opacity: 0.45,
    transform: [{ rotate: '-7deg' }, { translateX: -5 }],
  },
  cover: {
    width: 78,
    height: 108,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#fbbf24',
  },
  infoCol: {
    flex: 1,
  },
  hotPill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    marginBottom: 6,
  },
  hotText: {
    fontSize: 9.5,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 15.5,
    fontWeight: '900',
  },
  meta: {
    fontSize: 11.5,
    marginTop: 2,
  },
  excerpt: {
    fontSize: 11.5,
    lineHeight: 16,
    marginTop: 5,
    marginBottom: 9,
  },
  playCta: {
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
  },
  playCtaText: {
    color: '#0f172a',
    fontSize: 12,
    fontWeight: '900',
  },
});
