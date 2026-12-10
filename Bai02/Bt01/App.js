import React, { useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  Modal,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Header from './components/Header';
import FeaturedBanner from './components/FeaturedBanner';
import CategoryFilterBar from './components/CategoryFilterBar';
import StoryCard from './components/StoryCard';
import AudioPlayerModal from './components/AudioPlayerModal';
import MiniPlayer from './components/MiniPlayer';
import LibraryTab from './components/LibraryTab';
import StoryCreatorTab from './components/StoryCreatorTab';
import QuickStartModal from './components/QuickStartModal';
import AddStoryModal from './components/AddStoryModal';
import FooterNav from './components/FooterNav';
import { STORIES, TOP_SOURCES, getYouTubeThumbnail } from './data/stories';
import { SHADOWS, THEME_PRESETS } from './styles/theme';

const THEME_KEYS = ['coral', 'gold', 'cyan'];

const ProfileTab = ({
  theme,
  themeKey,
  onSelectTheme,
  favoriteCount,
  recentCount,
  sleepMinutes,
  onOpenQuickStart,
}) => (
  <ScrollView
    style={[styles.profileScroll, { backgroundColor: theme.bg }]}
    contentContainerStyle={styles.profileContent}
    showsVerticalScrollIndicator={false}
  >
    <View
      style={[
        styles.profileCard,
        SHADOWS.card,
        { backgroundColor: theme.surface, borderColor: theme.border },
      ]}
    >
      <Image
        source={require('./assets/ai_hero_headphones.jpg')}
        style={styles.profileBanner}
        resizeMode="cover"
      />
      <View style={styles.profileBody}>
        <View
          style={[styles.profileBadge, { backgroundColor: theme.accentSoft }]}
        >
          <Text style={[styles.profileBadgeText, { color: theme.accent }]}>
            BÀI 2 · THIẾT KẾ GIAO DIỆN · MyApp_V2
          </Text>
        </View>
        <Text style={[styles.profileTitle, { color: theme.text }]}>
          Donghua Novel V2
        </Text>
        <Text style={[styles.profileDesc, { color: theme.textSubtle }]}>
          Phiên bản nâng cấp giao diện: hệ thống Theme 3 bảng màu, Banner đề
          xuất hiệu ứng transform, chế độ xem Lưới/Danh sách, Drop Shadow và
          sóng âm thanh Animated API.
        </Text>

        {/* Bộ chọn giao diện màu sắc */}
        <Text style={[styles.themeHeading, { color: theme.textMuted }]}>
          CHỌN BẢNG MÀU GIAO DIỆN
        </Text>
        <View style={styles.themeRow}>
          {THEME_KEYS.map((k) => {
            const preset = THEME_PRESETS[k];
            const active = themeKey === k;
            return (
              <TouchableOpacity
                key={k}
                style={[
                  styles.themeChip,
                  {
                    backgroundColor: active ? preset.accent : theme.bg,
                    borderColor: active ? preset.accentBorder : theme.border,
                  },
                ]}
                onPress={() => onSelectTheme(k)}
              >
                <Text
                  style={[
                    styles.themeChipText,
                    { color: active ? '#0f172a' : theme.textSubtle },
                  ]}
                >
                  {preset.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.statsRow}>
          <View
            style={[
              styles.statBox,
              { backgroundColor: theme.bg, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.statNum, { color: theme.accent }]}>
              {favoriteCount}
            </Text>
            <Text style={[styles.statLabel, { color: theme.textMuted }]}>
              Yêu thích
            </Text>
          </View>
          <View
            style={[
              styles.statBox,
              { backgroundColor: theme.bg, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.statNum, { color: theme.accent }]}>
              {recentCount}
            </Text>
            <Text style={[styles.statLabel, { color: theme.textMuted }]}>
              Đã nghe
            </Text>
          </View>
          <View
            style={[
              styles.statBox,
              { backgroundColor: theme.bg, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.statNum, { color: theme.accent }]}>
              {sleepMinutes > 0 ? `${sleepMinutes}p` : 'Tắt'}
            </Text>
            <Text style={[styles.statLabel, { color: theme.textMuted }]}>
              Hẹn giờ
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={[
            styles.quickGuideBtn,
            { backgroundColor: theme.surfaceAlt, borderColor: theme.border },
          ]}
          onPress={onOpenQuickStart}
        >
          <Text style={[styles.quickGuideText, { color: theme.gold }]}>
            👋 Mở hướng dẫn bắt đầu nhanh
          </Text>
        </TouchableOpacity>

        <View style={[styles.divider, { backgroundColor: theme.border }]} />

        <Text style={[styles.metaRow, { color: theme.textSubtle }]}>
          <Text style={[styles.metaLabel, { color: theme.accent }]}>
            Sinh viên:{' '}
          </Text>
          Bo Mang Quốc Hoàng (CD-CNTT18B13)
        </Text>
        <Text style={[styles.metaRow, { color: theme.textSubtle }]}>
          <Text style={[styles.metaLabel, { color: theme.accent }]}>
            Lớp:{' '}
          </Text>
          CĐ-CNTT18B · React Native (Expo Snack)
        </Text>
      </View>
    </View>
  </ScrollView>
);

export default function App() {
  const [themeKey, setThemeKey] = useState('coral');
  const [viewMode, setViewMode] = useState('list');
  const [stories, setStories] = useState(STORIES);
  const [activeTab, setActiveTab] = useState('explore');
  const [searchText, setSearchText] = useState('');
  const [linkText, setLinkText] = useState(
    'https://www.youtube.com/watch?v=jfKfPfyJRdk'
  );
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');

  const [favoriteIds, setFavoriteIds] = useState(['s1']);
  const [recentIds, setRecentIds] = useState(['s1']);

  const [currentStory, setCurrentStory] = useState(STORIES[0]);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSeconds, setCurrentSeconds] = useState(50);
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0);
  const [sleepMinutes, setSleepMinutes] = useState(0);
  const [playerVisible, setPlayerVisible] = useState(false);
  const [quickStartVisible, setQuickStartVisible] = useState(false);
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [editingStory, setEditingStory] = useState(null);
  const [pendingDeleteStory, setPendingDeleteStory] = useState(null);

  const theme = THEME_PRESETS[themeKey] || THEME_PRESETS.coral;

  const handleCycleTheme = () => {
    const nextIdx = (THEME_KEYS.indexOf(themeKey) + 1) % THEME_KEYS.length;
    setThemeKey(THEME_KEYS[nextIdx]);
  };

  useEffect(() => {
    if (!isPlaying || !currentStory) return;

    const chapter =
      currentStory.chapters[chapterIndex] || currentStory.chapters[0];
    const intervalMs = Math.max(250, Math.round(1000 / playbackSpeed));

    const timer = setInterval(() => {
      setCurrentSeconds((prev) => {
        if (prev + 1 >= chapter.duration) {
          if (chapterIndex < currentStory.chapters.length - 1) {
            setChapterIndex((idx) => idx + 1);
            return 0;
          }
          setIsPlaying(false);
          return chapter.duration;
        }
        return prev + 1;
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [isPlaying, currentStory, chapterIndex, playbackSpeed]);

  const filteredStories = useMemo(() => {
    const kw = searchText.trim().toLowerCase();
    return stories.filter((item) => {
      const matchCategory =
        selectedCategory === 'Tất cả' || item.category === selectedCategory;
      const matchKw =
        !kw ||
        item.title.toLowerCase().includes(kw) ||
        item.author.toLowerCase().includes(kw) ||
        item.narrator.toLowerCase().includes(kw);
      return matchCategory && matchKw;
    });
  }, [stories, searchText, selectedCategory]);

  const favoriteStories = useMemo(
    () => stories.filter((s) => favoriteIds.includes(s.id)),
    [stories, favoriteIds]
  );

  const recentStories = useMemo(
    () =>
      recentIds
        .map((id) => stories.find((s) => s.id === id))
        .filter(Boolean),
    [stories, recentIds]
  );

  const handleToggleFavorite = (storyId) => {
    setFavoriteIds((prev) =>
      prev.includes(storyId)
        ? prev.filter((id) => id !== storyId)
        : [...prev, storyId]
    );
  };

  const handleSelectStory = (story) => {
    const isSame = currentStory?.id === story.id;
    if (!isSame) {
      setCurrentStory(story);
      setChapterIndex(0);
      setCurrentSeconds(0);
    }
    setIsPlaying(true);
    setPlayerVisible(true);
    setRecentIds((prev) => [story.id, ...prev.filter((id) => id !== story.id)]);
  };

  const handleSelectChapter = (idx) => {
    if (!currentStory) return;
    if (idx < 0 || idx >= currentStory.chapters.length) return;
    setChapterIndex(idx);
    setCurrentSeconds(0);
    setIsPlaying(true);
  };

  const handleSeekDelta = (delta) => {
    if (!currentStory) return;
    const chapter =
      currentStory.chapters[chapterIndex] || currentStory.chapters[0];
    setCurrentSeconds((prev) =>
      Math.max(0, Math.min(chapter.duration, prev + delta))
    );
  };

  const handleListenFromLink = () => {
    const trimmed = linkText.trim();
    if (getYouTubeThumbnail(trimmed)) {
      setEditingStory(null);
      setAddModalVisible(true);
      return;
    }
    if (stories.length > 0) {
      handleSelectStory(stories[0]);
    }
  };

  const handleOpenAddStory = () => {
    setEditingStory(null);
    setAddModalVisible(true);
  };

  const handleOpenEditStory = (story) => {
    setPlayerVisible(false);
    setEditingStory(story);
    setAddModalVisible(true);
  };

  const handleSaveStory = (savedStory) => {
    const exists = stories.some((s) => s.id === savedStory.id);
    if (exists) {
      setStories((prev) =>
        prev.map((s) => (s.id === savedStory.id ? savedStory : s))
      );
      if (currentStory?.id === savedStory.id) {
        setCurrentStory(savedStory);
      }
    } else {
      setStories((prev) => [savedStory, ...prev]);
      setSelectedCategory('Tất cả');
      setActiveTab('explore');
      handleSelectStory(savedStory);
    }
    setEditingStory(null);
  };

  const handleRequestDelete = (story) => {
    setPendingDeleteStory(story);
  };

  const handleConfirmDelete = () => {
    if (!pendingDeleteStory) return;
    const deletedId = pendingDeleteStory.id;
    const remaining = stories.filter((s) => s.id !== deletedId);

    setStories(remaining);
    setFavoriteIds((prev) => prev.filter((id) => id !== deletedId));
    setRecentIds((prev) => prev.filter((id) => id !== deletedId));

    if (currentStory?.id === deletedId) {
      setIsPlaying(false);
      setPlayerVisible(false);
      setChapterIndex(0);
      setCurrentSeconds(0);
      setCurrentStory(remaining[0] || null);
    }
    setPendingDeleteStory(null);
  };

  const showFeatured = selectedCategory === 'Tất cả' && !searchText.trim();

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <StatusBar barStyle="light-content" backgroundColor={theme.bg} />
      <Header
        theme={theme}
        sleepMinutes={sleepMinutes}
        onOpenQuickStart={() => setQuickStartVisible(true)}
        onCycleTheme={handleCycleTheme}
        onOpenAddStory={handleOpenAddStory}
      />

      {activeTab === 'explore' && (
        <View style={styles.body}>
          <CategoryFilterBar
            theme={theme}
            searchText={searchText}
            onChangeSearch={setSearchText}
            linkText={linkText}
            onChangeLink={setLinkText}
            onOpenAddStory={handleOpenAddStory}
            onListenLink={handleListenFromLink}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />

          <FlatList
            key={viewMode}
            data={filteredStories}
            numColumns={viewMode === 'grid' ? 2 : 1}
            columnWrapperStyle={
              viewMode === 'grid' ? styles.gridRow : undefined
            }
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={
              <View style={styles.topSection}>
                {showFeatured && (
                  <FeaturedBanner
                    story={stories[0]}
                    theme={theme}
                    onPressPlay={handleSelectStory}
                  />
                )}

                <View style={styles.topHeader}>
                  <Text style={[styles.topTitle, { color: theme.text }]}>
                    🔥 Top nghe nhiều
                  </Text>
                  <Text style={[styles.topFilter, { color: theme.textMuted }]}>
                    {selectedCategory} ⌄
                  </Text>
                </View>

                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.sourceRow}
                >
                  {TOP_SOURCES.map((src) => (
                    <TouchableOpacity
                      key={src.id}
                      style={[
                        styles.sourceCard,
                        SHADOWS.card,
                        {
                          backgroundColor: theme.surface,
                          borderColor: src.color,
                        },
                      ]}
                      onPress={() => setSelectedCategory(src.tag)}
                    >
                      <View
                        style={[
                          styles.rankBadge,
                          { backgroundColor: src.color },
                        ]}
                      >
                        <Text style={styles.rankText}>{src.rank}</Text>
                      </View>
                      <Text style={styles.sourceIcon}>{src.icon}</Text>
                      <Text
                        style={[styles.sourceName, { color: theme.textSubtle }]}
                        numberOfLines={1}
                      >
                        {src.name}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>

                {/* Thanh tiêu đề + nút chuyển đổi Danh sách / Lưới */}
                <View style={styles.listToolbar}>
                  <Text
                    style={[
                      styles.storyListHeading,
                      { color: theme.textMuted },
                    ]}
                  >
                    TRUYỆN AUDIO ({filteredStories.length})
                  </Text>
                  <View
                    style={[
                      styles.layoutSwitch,
                      {
                        backgroundColor: theme.surface,
                        borderColor: theme.border,
                      },
                    ]}
                  >
                    <TouchableOpacity
                      style={[
                        styles.layoutBtn,
                        viewMode === 'list' && {
                          backgroundColor: theme.accent,
                        },
                      ]}
                      onPress={() => setViewMode('list')}
                    >
                      <Text
                        style={[
                          styles.layoutText,
                          {
                            color:
                              viewMode === 'list'
                                ? '#0f172a'
                                : theme.textMuted,
                          },
                        ]}
                      >
                        ☰ Danh sách
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        styles.layoutBtn,
                        viewMode === 'grid' && {
                          backgroundColor: theme.accent,
                        },
                      ]}
                      onPress={() => setViewMode('grid')}
                    >
                      <Text
                        style={[
                          styles.layoutText,
                          {
                            color:
                              viewMode === 'grid'
                                ? '#0f172a'
                                : theme.textMuted,
                          },
                        ]}
                      >
                        ⊞ Lưới
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            }
            renderItem={({ item }) => (
              <StoryCard
                story={item}
                theme={theme}
                layout={viewMode}
                isFavorite={favoriteIds.includes(item.id)}
                isCurrent={currentStory?.id === item.id}
                onPress={handleSelectStory}
                onToggleFavorite={handleToggleFavorite}
                onEdit={handleOpenEditStory}
                onDelete={handleRequestDelete}
              />
            )}
            ListEmptyComponent={
              <View style={styles.emptyBox}>
                <Text style={[styles.emptyText, { color: theme.textMuted }]}>
                  Không tìm thấy truyện phù hợp.
                </Text>
              </View>
            }
          />
        </View>
      )}

      {activeTab === 'library' && (
        <LibraryTab
          theme={theme}
          favoriteStories={favoriteStories}
          recentStories={recentStories}
          favoriteIds={favoriteIds}
          currentStoryId={currentStory?.id}
          onSelectStory={handleSelectStory}
          onToggleFavorite={handleToggleFavorite}
          onEditStory={handleOpenEditStory}
          onDeleteStory={handleRequestDelete}
        />
      )}

      {activeTab === 'create' && (
        <StoryCreatorTab
          onBackHome={() => setActiveTab('explore')}
          onListenGenerated={handleSelectStory}
        />
      )}

      {activeTab === 'profile' && (
        <ProfileTab
          theme={theme}
          themeKey={themeKey}
          onSelectTheme={setThemeKey}
          favoriteCount={favoriteIds.length}
          recentCount={recentIds.length}
          sleepMinutes={sleepMinutes}
          onOpenQuickStart={() => setQuickStartVisible(true)}
        />
      )}

      <MiniPlayer
        theme={theme}
        story={currentStory}
        chapterIndex={chapterIndex}
        isPlaying={isPlaying}
        currentSeconds={currentSeconds}
        onOpen={() => setPlayerVisible(true)}
        onTogglePlay={() => setIsPlaying((prev) => !prev)}
        onSeekDelta={handleSeekDelta}
        onPrevChapter={() => handleSelectChapter(chapterIndex - 1)}
        onNextChapter={() => handleSelectChapter(chapterIndex + 1)}
      />

      <FooterNav
        theme={theme}
        activeTab={activeTab}
        libraryCount={favoriteIds.length}
        onSelectTab={setActiveTab}
      />

      <AudioPlayerModal
        theme={theme}
        visible={playerVisible}
        story={currentStory}
        chapterIndex={chapterIndex}
        isPlaying={isPlaying}
        currentSeconds={currentSeconds}
        playbackSpeed={playbackSpeed}
        sleepMinutes={sleepMinutes}
        isFavorite={
          currentStory ? favoriteIds.includes(currentStory.id) : false
        }
        onClose={() => setPlayerVisible(false)}
        onTogglePlay={() => setIsPlaying((prev) => !prev)}
        onSeekDelta={handleSeekDelta}
        onSelectChapter={handleSelectChapter}
        onChangeSpeed={setPlaybackSpeed}
        onChangeSleep={setSleepMinutes}
        onToggleFavorite={handleToggleFavorite}
        onEditStory={handleOpenEditStory}
        onDeleteStory={handleRequestDelete}
      />

      <QuickStartModal
        visible={quickStartVisible}
        onClose={() => setQuickStartVisible(false)}
        onSearchMode={() => {
          setQuickStartVisible(false);
          setActiveTab('explore');
        }}
        onPasteMode={() => {
          setQuickStartVisible(false);
          handleOpenAddStory();
        }}
        onCreateMode={() => {
          setQuickStartVisible(false);
          setActiveTab('create');
        }}
      />

      <AddStoryModal
        visible={addModalVisible}
        initialUrl={linkText}
        editingStory={editingStory}
        onClose={() => {
          setAddModalVisible(false);
          setEditingStory(null);
        }}
        onSaveStory={handleSaveStory}
      />

      <Modal
        visible={Boolean(pendingDeleteStory)}
        transparent
        animationType="fade"
        onRequestClose={() => setPendingDeleteStory(null)}
      >
        <View style={styles.confirmOverlay}>
          <View
            style={[
              styles.confirmCard,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.confirmTitle, { color: theme.text }]}>
              Xác nhận xóa truyện
            </Text>
            <Text style={[styles.confirmDesc, { color: theme.textSubtle }]}>
              Bạn có chắc chắn muốn xóa{' '}
              <Text style={[styles.confirmHighlight, { color: theme.accent }]}>
                {pendingDeleteStory?.title}
              </Text>{' '}
              khỏi danh sách không?
            </Text>
            <View style={styles.confirmBtnRow}>
              <TouchableOpacity
                style={[
                  styles.confirmCancelBtn,
                  { backgroundColor: theme.bg, borderColor: theme.border },
                ]}
                onPress={() => setPendingDeleteStory(null)}
              >
                <Text style={styles.confirmCancelText}>Hủy</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.confirmDeleteBtn}
                onPress={handleConfirmDelete}
              >
                <Text style={styles.confirmDeleteText}>Xóa truyện</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  body: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 14,
    paddingBottom: 16,
  },
  gridRow: {
    gap: 10,
  },
  topSection: {
    paddingTop: 4,
  },
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  topTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  topFilter: {
    fontSize: 12,
    fontWeight: '600',
  },
  sourceRow: {
    gap: 10,
    paddingBottom: 14,
  },
  sourceCard: {
    width: 86,
    height: 82,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 6,
    position: 'relative',
  },
  rankBadge: {
    position: 'absolute',
    top: 5,
    left: 5,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankText: {
    color: '#0f172a',
    fontSize: 10,
    fontWeight: '900',
  },
  sourceIcon: {
    fontSize: 22,
    color: '#38bdf8',
    fontWeight: '900',
    marginTop: 6,
  },
  sourceName: {
    fontSize: 10.5,
    fontWeight: '700',
    marginTop: 4,
  },
  listToolbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  storyListHeading: {
    fontSize: 11.5,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  layoutSwitch: {
    flexDirection: 'row',
    borderRadius: 999,
    padding: 3,
    borderWidth: 1,
  },
  layoutBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  layoutText: {
    fontSize: 11,
    fontWeight: '800',
  },
  emptyBox: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    fontWeight: '600',
  },
  profileScroll: {
    flex: 1,
  },
  profileContent: {
    padding: 16,
    flexGrow: 1,
    justifyContent: 'center',
  },
  profileCard: {
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
  },
  profileBanner: {
    width: '100%',
    height: 145,
  },
  profileBody: {
    padding: 18,
  },
  profileBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 8,
  },
  profileBadgeText: {
    fontSize: 10,
    fontWeight: '800',
  },
  profileTitle: {
    fontSize: 21,
    fontWeight: '900',
    marginBottom: 6,
  },
  profileDesc: {
    fontSize: 13.5,
    lineHeight: 20,
  },
  themeHeading: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginTop: 14,
    marginBottom: 8,
  },
  themeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  themeChip: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 8,
    alignItems: 'center',
  },
  themeChipText: {
    fontSize: 11,
    fontWeight: '800',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  statBox: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
    borderWidth: 1,
  },
  statNum: {
    fontSize: 17,
    fontWeight: '900',
  },
  statLabel: {
    fontSize: 11,
    marginTop: 2,
  },
  quickGuideBtn: {
    marginTop: 14,
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  quickGuideText: {
    fontSize: 13,
    fontWeight: '800',
  },
  divider: {
    height: 1,
    marginVertical: 14,
  },
  metaRow: {
    fontSize: 13,
    marginBottom: 5,
  },
  metaLabel: {
    fontWeight: '700',
  },
  confirmOverlay: {
    flex: 1,
    backgroundColor: 'rgba(5, 8, 18, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  confirmCard: {
    width: '100%',
    maxWidth: 340,
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
  },
  confirmTitle: {
    fontSize: 17,
    fontWeight: '900',
    marginBottom: 8,
  },
  confirmDesc: {
    fontSize: 13.5,
    lineHeight: 20,
    marginBottom: 18,
  },
  confirmHighlight: {
    fontWeight: '800',
  },
  confirmBtnRow: {
    flexDirection: 'row',
    gap: 10,
  },
  confirmCancelBtn: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 11,
    alignItems: 'center',
    borderWidth: 1,
  },
  confirmCancelText: {
    color: '#e2e8f0',
    fontSize: 13.5,
    fontWeight: '700',
  },
  confirmDeleteBtn: {
    flex: 1,
    backgroundColor: '#dc2626',
    borderRadius: 12,
    paddingVertical: 11,
    alignItems: 'center',
  },
  confirmDeleteText: {
    color: '#ffffff',
    fontSize: 13.5,
    fontWeight: '800',
  },
});
