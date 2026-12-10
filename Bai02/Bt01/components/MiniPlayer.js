import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { formatTime } from '../data/stories';
import { SHADOWS } from '../styles/theme';
import EqualizerBars from './EqualizerBars';

const MiniPlayer = ({
  theme,
  story,
  chapterIndex,
  isPlaying,
  currentSeconds,
  onOpen,
  onTogglePlay,
  onSeekDelta,
  onPrevChapter,
  onNextChapter,
}) => {
  if (!story) return null;

  const chapter = story.chapters[chapterIndex] || story.chapters[0];
  const pct = Math.min(100, Math.round((currentSeconds / chapter.duration) * 100));

  return (
    <View style={[styles.outer, { backgroundColor: theme.bg }]}>
      <View
        style={[
          styles.card,
          SHADOWS.floating,
          { backgroundColor: theme.surface, borderColor: theme.border },
        ]}
      >
        <View style={styles.progressRow}>
          <View style={[styles.track, { backgroundColor: theme.surfaceAlt }]}>
            <View
              style={[
                styles.fill,
                { width: `${pct}%`, backgroundColor: theme.accent },
              ]}
            />
          </View>
          <Text style={[styles.pctText, { color: theme.textMuted }]}>
            {pct}%
          </Text>
        </View>

        <TouchableOpacity
          style={styles.bar}
          activeOpacity={0.9}
          onPress={onOpen}
        >
          <EqualizerBars isPlaying={isPlaying} color={theme.accent} />

          <View style={styles.info}>
            <Text style={[styles.title, { color: theme.text }]} numberOfLines={1}>
              {story.title}
            </Text>
            <Text
              style={[styles.sub, { color: theme.textMuted }]}
              numberOfLines={1}
            >
              {chapter.title} · {formatTime(currentSeconds)}
            </Text>
          </View>

          <View style={styles.controls}>
            <TouchableOpacity onPress={onPrevChapter} style={styles.ctrlBtn}>
              <Text style={styles.ctrlText}>⏮</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => onSeekDelta(-15)}
              style={styles.ctrlBtn}
            >
              <Text style={styles.ctrlText}>⏪</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.playBtn, { backgroundColor: theme.accent }]}
              onPress={onTogglePlay}
            >
              <Text style={styles.playText}>{isPlaying ? '⏸' : '▶'}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => onSeekDelta(15)}
              style={styles.ctrlBtn}
            >
              <Text style={styles.ctrlText}>⏩</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={onNextChapter} style={styles.ctrlBtn}>
              <Text style={styles.ctrlText}>⏭</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default MiniPlayer;

const styles = StyleSheet.create({
  outer: {
    paddingHorizontal: 12,
    paddingTop: 4,
  },
  card: {
    borderRadius: 18,
    borderWidth: 1,
    paddingTop: 8,
    paddingHorizontal: 12,
    paddingBottom: 6,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  track: {
    flex: 1,
    height: 3.5,
    borderRadius: 999,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
  },
  pctText: {
    fontSize: 10.5,
    fontWeight: '700',
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 13,
    fontWeight: '800',
  },
  sub: {
    fontSize: 11,
    marginTop: 1,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  ctrlBtn: {
    padding: 4,
  },
  ctrlText: {
    color: '#cbd5e1',
    fontSize: 13,
  },
  playBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playText: {
    color: '#0f172a',
    fontSize: 13,
    fontWeight: '900',
  },
});
