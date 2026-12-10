import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import StoryCard from './StoryCard';

const LibraryTab = ({
  theme,
  favoriteStories,
  recentStories,
  favoriteIds,
  currentStoryId,
  onSelectStory,
  onToggleFavorite,
  onEditStory,
  onDeleteStory,
}) => {
  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.bg }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.sectionTitle, { color: theme.accent }]}>
        TRUYỆN YÊU THÍCH ({favoriteStories.length})
      </Text>
      {favoriteStories.length === 0 ? (
        <View
          style={[
            styles.emptyCard,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}
        >
          <Text style={[styles.emptyText, { color: theme.textMuted }]}>
            Chưa có truyện yêu thích. Hãy bấm biểu tượng ♡ trên thẻ truyện để
            lưu vào đây.
          </Text>
        </View>
      ) : (
        favoriteStories.map((story) => (
          <StoryCard
            key={`fav-${story.id}`}
            story={story}
            theme={theme}
            isFavorite={favoriteIds.includes(story.id)}
            isCurrent={currentStoryId === story.id}
            onPress={onSelectStory}
            onToggleFavorite={onToggleFavorite}
            onEdit={onEditStory}
            onDelete={onDeleteStory}
          />
        ))
      )}

      <Text
        style={[
          styles.sectionTitle,
          { marginTop: 18, color: theme.accent },
        ]}
      >
        NGHE GẦN ĐÂY ({recentStories.length})
      </Text>
      {recentStories.length === 0 ? (
        <View
          style={[
            styles.emptyCard,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}
        >
          <Text style={[styles.emptyText, { color: theme.textMuted }]}>
            Bạn chưa mở truyện mới nào. Chọn truyện ở Trang chủ để bắt đầu nghe!
          </Text>
        </View>
      ) : (
        recentStories.map((story) => (
          <StoryCard
            key={`rec-${story.id}`}
            story={story}
            theme={theme}
            isFavorite={favoriteIds.includes(story.id)}
            isCurrent={currentStoryId === story.id}
            onPress={onSelectStory}
            onToggleFavorite={onToggleFavorite}
            onEdit={onEditStory}
            onDelete={onDeleteStory}
          />
        ))
      )}
    </ScrollView>
  );
};

export default LibraryTab;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 24,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.9,
    marginBottom: 10,
  },
  emptyCard: {
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
  },
  emptyText: {
    fontSize: 13,
    lineHeight: 20,
  },
});
