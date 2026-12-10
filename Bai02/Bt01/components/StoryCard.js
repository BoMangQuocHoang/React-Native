import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  CATEGORY_THEMES,
  extractYouTubeId,
  resolveStoryCover,
} from '../data/stories';
import { SHADOWS } from '../styles/theme';

const StoryCard = ({
  story,
  theme,
  layout = 'list',
  isFavorite,
  isCurrent,
  onPress,
  onToggleFavorite,
  onEdit,
  onDelete,
}) => {
  const catTheme =
    CATEGORY_THEMES[story.category] || CATEGORY_THEMES['Tiên hiệp'];
  const coverSource = resolveStoryCover(story);
  const isYouTube = Boolean(extractYouTubeId(story.externalUrl || ''));
  const isGrid = layout === 'grid';

  return (
    <TouchableOpacity
      style={[
        isGrid ? styles.gridCard : styles.card,
        SHADOWS.card,
        {
          backgroundColor: isCurrent ? theme.surfaceAlt : theme.surface,
          borderColor: isCurrent ? theme.accent : theme.border,
        },
      ]}
      activeOpacity={0.86}
      onPress={() => onPress(story)}
    >
      {/* Ảnh bìa kèm badge điểm sao đặt nổi trên góc */}
      <View style={isGrid ? styles.gridCoverWrap : styles.coverWrap}>
        <Image
          source={coverSource}
          style={isGrid ? styles.gridCoverImg : styles.coverImg}
          resizeMode="cover"
        />
        <View style={styles.ratingOverlay}>
          <Text style={styles.ratingOverlayText}>★ {story.rating}</Text>
        </View>
        {isYouTube && (
          <View style={styles.ytCorner}>
            <Text style={styles.ytCornerText}>YT</Text>
          </View>
        )}
      </View>

      <View style={styles.infoCol}>
        <View style={styles.topRow}>
          <View style={[styles.catBadge, { backgroundColor: catTheme.badgeBg }]}>
            <Text style={[styles.catText, { color: catTheme.accent }]}>
              {story.category}
            </Text>
          </View>

          <View style={styles.cardActions}>
            {onEdit && (
              <TouchableOpacity
                onPress={() => onEdit(story)}
                style={styles.pillBtn}
                hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
              >
                <Text style={styles.actionIcon}>✏️</Text>
              </TouchableOpacity>
            )}
            {onDelete && (
              <TouchableOpacity
                onPress={() => onDelete(story)}
                style={styles.pillBtn}
                hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
              >
                <Text style={styles.actionIcon}>🗑️</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity
              onPress={() => onToggleFavorite(story.id)}
              hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
            >
              <Text
                style={[
                  styles.heart,
                  { color: isFavorite ? theme.accent : theme.textMuted },
                ]}
              >
                {isFavorite ? '♥' : '♡'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={[styles.title, { color: theme.text }]} numberOfLines={1}>
          {story.title}
        </Text>
        <Text style={[styles.meta, { color: theme.textMuted }]} numberOfLines={1}>
          {story.author} · {story.narrator}
        </Text>

        <View style={[styles.bottomRow, { borderTopColor: theme.border }]}>
          <Text style={[styles.statText, { color: theme.textSubtle }]}>
            📖 {story.chapters.length} ch
          </Text>
          <Text style={[styles.statText, { color: theme.textSubtle }]}>
            🎧 {story.listens}
          </Text>
          {isCurrent && (
            <Text style={[styles.playingTag, { color: theme.accent }]}>
              ● Phát
            </Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default StoryCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: 16,
    padding: 10,
    marginBottom: 11,
    borderWidth: 1.2,
    gap: 12,
    alignItems: 'center',
  },
  gridCard: {
    flex: 1,
    borderRadius: 16,
    padding: 10,
    marginBottom: 11,
    borderWidth: 1.2,
  },
  coverWrap: {
    position: 'relative',
  },
  gridCoverWrap: {
    position: 'relative',
    marginBottom: 8,
  },
  coverImg: {
    width: 68,
    height: 94,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  gridCoverImg: {
    width: '100%',
    height: 132,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  ratingOverlay: {
    position: 'absolute',
    bottom: 5,
    left: 5,
    backgroundColor: 'rgba(11, 17, 30, 0.85)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  ratingOverlayText: {
    color: '#fbbf24',
    fontSize: 10,
    fontWeight: '800',
  },
  ytCorner: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: '#dc2626',
    paddingHorizontal: 5,
    paddingVertical: 1.5,
    borderRadius: 5,
  },
  ytCornerText: {
    color: '#ffffff',
    fontSize: 9,
    fontWeight: '900',
  },
  infoCol: {
    flex: 1,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  catBadge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  catText: {
    fontSize: 10,
    fontWeight: '800',
  },
  cardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  pillBtn: {
    paddingHorizontal: 2,
  },
  actionIcon: {
    fontSize: 12.5,
  },
  heart: {
    fontSize: 18,
  },
  title: {
    fontSize: 14.5,
    fontWeight: '800',
  },
  meta: {
    fontSize: 11.5,
    marginTop: 2,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
    paddingTop: 6,
    borderTopWidth: 1,
  },
  statText: {
    fontSize: 10.5,
    fontWeight: '600',
  },
  playingTag: {
    marginLeft: 'auto',
    fontSize: 10.5,
    fontWeight: '900',
  },
});
