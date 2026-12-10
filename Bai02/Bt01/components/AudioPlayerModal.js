import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Image,
  Linking,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  extractYouTubeId,
  formatTime,
  resolveStoryCover,
} from '../data/stories';
import { SHADOWS } from '../styles/theme';
import EqualizerBars from './EqualizerBars';

const SPEEDS = [1.0, 1.25, 1.5, 2.0];
const SLEEP_OPTIONS = [0, 15, 30, 60];

const AudioPlayerModal = ({
  theme,
  visible,
  story,
  chapterIndex,
  isPlaying,
  currentSeconds,
  playbackSpeed,
  sleepMinutes,
  isFavorite,
  onClose,
  onTogglePlay,
  onSeekDelta,
  onSelectChapter,
  onChangeSpeed,
  onChangeSleep,
  onToggleFavorite,
  onEditStory,
  onDeleteStory,
}) => {
  const [showExcerpt, setShowExcerpt] = useState(true);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!isPlaying || !visible) {
      pulseAnim.setValue(1);
      return;
    }

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.07,
          duration: 650,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 650,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [isPlaying, visible, pulseAnim]);

  if (!story) return null;

  const chapter = story.chapters[chapterIndex] || story.chapters[0];
  const coverSource = resolveStoryCover(story);
  const isYouTube = Boolean(extractYouTubeId(story.externalUrl || ''));
  const progressPct = Math.min(
    100,
    Math.round((currentSeconds / chapter.duration) * 100)
  );

  const handleOpenExternal = async () => {
    if (!story.externalUrl) return;
    try {
      await Linking.openURL(story.externalUrl);
    } catch (_err) {
      // Bỏ qua nếu thiết bị không mở được liên kết ngoài
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View
          style={[
            styles.sheet,
            { backgroundColor: theme.bg, borderColor: theme.border },
          ]}
        >
          <View
            style={[styles.topBar, { borderBottomColor: theme.border }]}
          >
            <TouchableOpacity style={styles.iconBtn} onPress={onClose}>
              <Text style={styles.iconBtnText}>⌄ Thu gọn</Text>
            </TouchableOpacity>
            <View style={styles.eqWrap}>
              <EqualizerBars isPlaying={isPlaying} color={theme.accent} />
              <Text style={[styles.nowPlayingLabel, { color: theme.accent }]}>
                GIỌNG ĐỌC AI · V2
              </Text>
            </View>
            <TouchableOpacity
              style={styles.iconBtn}
              onPress={() => onToggleFavorite(story.id)}
            >
              <Text
                style={[
                  styles.heartBtn,
                  { color: isFavorite ? theme.accent : theme.textMuted },
                ]}
              >
                {isFavorite ? '♥ Đã thích' : '♡ Thích'}
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.coverSection}>
              <Image
                source={coverSource}
                style={[
                  styles.bigCoverImg,
                  SHADOWS.floating,
                  { borderColor: theme.accent },
                ]}
                resizeMode="cover"
              />
              <Text style={[styles.storyTitle, { color: theme.text }]}>
                {story.title}
              </Text>
              <Text style={[styles.storyMeta, { color: theme.textMuted }]}>
                {story.author} · {story.narrator}
              </Text>
              <Text style={[styles.chapterNow, { color: theme.accent }]}>
                {chapter.title}
              </Text>

              <View style={styles.quickPillRow}>
                <View
                  style={[
                    styles.quickPill,
                    { backgroundColor: theme.surface, borderColor: theme.border },
                  ]}
                >
                  <Text style={styles.quickPillText}>🎙️ Google TTS</Text>
                </View>
                <TouchableOpacity
                  style={[
                    styles.quickPill,
                    { backgroundColor: theme.surface, borderColor: theme.border },
                  ]}
                  onPress={() => setShowExcerpt(!showExcerpt)}
                >
                  <Text style={styles.quickPillText}>📖 Đọc Truyện</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.quickPill,
                    { backgroundColor: theme.surface, borderColor: theme.border },
                  ]}
                  onPress={() => onEditStory && onEditStory(story)}
                >
                  <Text style={styles.quickPillText}>✏️ Sửa</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.quickPill, styles.deletePill]}
                  onPress={() => onDeleteStory && onDeleteStory(story)}
                >
                  <Text style={styles.deletePillText}>🗑️ Xóa</Text>
                </TouchableOpacity>
              </View>

              {story.externalUrl ? (
                <TouchableOpacity
                  style={styles.externalBtn}
                  onPress={handleOpenExternal}
                >
                  <Text style={styles.externalBtnText}>
                    {isYouTube
                      ? '▶ Mở nghe trực tiếp trên YouTube'
                      : '🔗 Mở link truyện gốc'}
                  </Text>
                </TouchableOpacity>
              ) : null}
            </View>

            <View style={styles.playerBox}>
              <View style={[styles.track, { backgroundColor: theme.surface }]}>
                <View
                  style={[
                    styles.fill,
                    { width: `${progressPct}%`, backgroundColor: theme.accent },
                  ]}
                />
              </View>
              <View style={styles.timeRow}>
                <Text style={[styles.timeText, { color: theme.textMuted }]}>
                  {formatTime(currentSeconds)}
                </Text>
                <Text style={[styles.timeText, { color: theme.textMuted }]}>
                  {formatTime(chapter.duration)}
                </Text>
              </View>

              <View style={styles.controlsRow}>
                <TouchableOpacity
                  style={styles.subControl}
                  disabled={chapterIndex === 0}
                  onPress={() => onSelectChapter(chapterIndex - 1)}
                >
                  <Text
                    style={[
                      styles.subControlText,
                      chapterIndex === 0 && styles.disabledText,
                    ]}
                  >
                    ⏮
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.seekBtn,
                    { backgroundColor: theme.surface, borderColor: theme.border },
                  ]}
                  onPress={() => onSeekDelta(-15)}
                >
                  <Text style={styles.seekText}>↺ 15s</Text>
                </TouchableOpacity>

                <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
                  <TouchableOpacity
                    style={[
                      styles.playBtn,
                      SHADOWS.card,
                      { backgroundColor: theme.accent },
                    ]}
                    onPress={onTogglePlay}
                  >
                    <Text style={styles.playIcon}>
                      {isPlaying ? '⏸' : '▶'}
                    </Text>
                  </TouchableOpacity>
                </Animated.View>

                <TouchableOpacity
                  style={[
                    styles.seekBtn,
                    { backgroundColor: theme.surface, borderColor: theme.border },
                  ]}
                  onPress={() => onSeekDelta(15)}
                >
                  <Text style={styles.seekText}>15s ↻</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.subControl}
                  disabled={chapterIndex >= story.chapters.length - 1}
                  onPress={() => onSelectChapter(chapterIndex + 1)}
                >
                  <Text
                    style={[
                      styles.subControlText,
                      chapterIndex >= story.chapters.length - 1 &&
                        styles.disabledText,
                    ]}
                  >
                    ⏭
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.optionGroup}>
              <Text style={[styles.sectionTitle, { color: theme.textMuted }]}>
                TỐC ĐỘ GIỌNG AI
              </Text>
              <View style={styles.pillRow}>
                {SPEEDS.map((spd) => {
                  const active = playbackSpeed === spd;
                  return (
                    <TouchableOpacity
                      key={spd}
                      style={[
                        styles.optPill,
                        {
                          backgroundColor: active
                            ? theme.accent
                            : theme.surface,
                          borderColor: active
                            ? theme.accentBorder
                            : theme.border,
                        },
                      ]}
                      onPress={() => onChangeSpeed(spd)}
                    >
                      <Text
                        style={[
                          styles.optText,
                          { color: active ? '#0f172a' : theme.textSubtle },
                        ]}
                      >
                        {spd}x
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <Text
                style={[
                  styles.sectionTitle,
                  { marginTop: 14, color: theme.textMuted },
                ]}
              >
                HẸN GIỜ TẮT
              </Text>
              <View style={styles.pillRow}>
                {SLEEP_OPTIONS.map((mins) => {
                  const active = sleepMinutes === mins;
                  return (
                    <TouchableOpacity
                      key={mins}
                      style={[
                        styles.optPill,
                        {
                          backgroundColor: active
                            ? theme.accent
                            : theme.surface,
                          borderColor: active
                            ? theme.accentBorder
                            : theme.border,
                        },
                      ]}
                      onPress={() => onChangeSleep(mins)}
                    >
                      <Text
                        style={[
                          styles.optText,
                          { color: active ? '#0f172a' : theme.textSubtle },
                        ]}
                      >
                        {mins === 0 ? 'Tắt' : `${mins} phút`}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            {showExcerpt && (
              <View
                style={[
                  styles.excerptBox,
                  { backgroundColor: theme.surface, borderColor: theme.border },
                ]}
              >
                <Text
                  style={[styles.sectionTitle, { color: theme.textMuted }]}
                >
                  NỘI DUNG CHƯƠNG
                </Text>
                <Text style={[styles.excerptText, { color: theme.textSubtle }]}>
                  {chapter.excerpt}
                </Text>
              </View>
            )}

            <View style={styles.chapterSection}>
              <Text style={[styles.sectionTitle, { color: theme.textMuted }]}>
                DANH SÁCH CHƯƠNG ({story.chapters.length})
              </Text>
              {story.chapters.map((ch, idx) => {
                const active = idx === chapterIndex;
                return (
                  <TouchableOpacity
                    key={ch.id}
                    style={[
                      styles.chapterRow,
                      {
                        backgroundColor: active
                          ? theme.surfaceAlt
                          : theme.surface,
                        borderColor: active ? theme.accent : theme.border,
                      },
                    ]}
                    onPress={() => onSelectChapter(idx)}
                  >
                    <Text
                      style={[
                        styles.chapterTitle,
                        { color: active ? theme.accent : theme.textSubtle },
                      ]}
                      numberOfLines={1}
                    >
                      {active ? '🔊 ' : ''}
                      {ch.title}
                    </Text>
                    <Text
                      style={[styles.chapterDur, { color: theme.textMuted }]}
                    >
                      {formatTime(ch.duration)}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

export default AudioPlayerModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(5, 8, 18, 0.88)',
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '94%',
    paddingBottom: 16,
    borderTopWidth: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  iconBtn: {
    paddingVertical: 4,
    paddingHorizontal: 6,
  },
  iconBtnText: {
    color: '#cbd5e1',
    fontSize: 13,
    fontWeight: '700',
  },
  eqWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  nowPlayingLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.9,
  },
  heartBtn: {
    fontSize: 13,
    fontWeight: '700',
  },
  coverSection: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 18,
  },
  bigCoverImg: {
    width: 146,
    height: 196,
    borderRadius: 16,
    borderWidth: 2,
    marginBottom: 14,
  },
  storyTitle: {
    fontSize: 19,
    fontWeight: '900',
    textAlign: 'center',
  },
  storyMeta: {
    fontSize: 12.5,
    marginTop: 4,
  },
  chapterNow: {
    fontSize: 13,
    fontWeight: '700',
    marginTop: 6,
    textAlign: 'center',
  },
  quickPillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginTop: 14,
  },
  quickPill: {
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  quickPillText: {
    color: '#e2e8f0',
    fontSize: 11,
    fontWeight: '700',
  },
  deletePill: {
    backgroundColor: 'rgba(185, 28, 28, 0.2)',
    borderColor: '#ef4444',
  },
  deletePillText: {
    color: '#fca5a5',
    fontSize: 11,
    fontWeight: '700',
  },
  externalBtn: {
    marginTop: 12,
    backgroundColor: '#b91c1c',
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#f87171',
  },
  externalBtnText: {
    color: '#ffffff',
    fontSize: 12.5,
    fontWeight: '800',
  },
  playerBox: {
    paddingHorizontal: 20,
    paddingTop: 18,
  },
  track: {
    height: 6,
    borderRadius: 999,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  timeText: {
    fontSize: 11.5,
    fontWeight: '600',
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    marginTop: 14,
  },
  subControl: {
    padding: 8,
  },
  subControlText: {
    color: '#f8fafc',
    fontSize: 22,
  },
  disabledText: {
    color: '#475569',
  },
  seekBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  seekText: {
    color: '#e2e8f0',
    fontSize: 12,
    fontWeight: '700',
  },
  playBtn: {
    width: 62,
    height: 62,
    borderRadius: 31,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playIcon: {
    color: '#0f172a',
    fontSize: 24,
    fontWeight: '900',
  },
  optionGroup: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.9,
    marginBottom: 8,
  },
  pillRow: {
    flexDirection: 'row',
    gap: 8,
  },
  optPill: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
  },
  optText: {
    fontSize: 12,
    fontWeight: '800',
  },
  excerptBox: {
    marginHorizontal: 20,
    marginTop: 18,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
  },
  excerptText: {
    fontSize: 13.5,
    lineHeight: 21,
  },
  chapterSection: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 20,
  },
  chapterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
  },
  chapterTitle: {
    fontSize: 13,
    fontWeight: '700',
    flex: 1,
    marginRight: 10,
  },
  chapterDur: {
    fontSize: 12,
    fontWeight: '600',
  },
});
