import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const AI_GENRES = [
  'Tu tiên',
  'Huyền huyễn',
  'Truyện ma',
  'Kiếm hiệp',
  'Đô thị',
  'Khoa huyễn',
];

const StoryCreatorTab = ({ onBackHome, onListenGenerated }) => {
  const [selectedGenre, setSelectedGenre] = useState('Tu tiên');
  const [idea, setIdea] = useState(
    'một thiếu niên sinh ra bị mất căn cốt, gia tộc ruồng bỏ'
  );
  const [generatedPlot, setGeneratedPlot] = useState({
    title: 'Vô Căn Chi Đạo',
    desc: 'Bị gia tộc ruồng bỏ vì sinh ra không có căn cốt, một thiếu niên yếu ớt tình cờ khám phá ra con đường tu luyện cấm kỵ, quyết tâm nghịch thiên cải mệnh, chứng đạo thành thần.',
  });

  const handleGenerate = () => {
    const cleanIdea = idea.trim() || 'thiếu niên bước vào con đường nghịch thiên';
    const titleMap = {
      'Tu tiên': 'Vô Căn Chi Đạo',
      'Huyền huyễn': 'Thần Ma Ký Sự',
      'Truyện ma': 'Đêm Sương Cổ Trấn',
      'Kiếm hiệp': 'Cô Kiếm Độc Hành',
      'Đô thị': 'Thần Hào Tái Sinh',
      'Khoa huyễn': 'Tinh Hải Khởi Nguyên',
    };

    setGeneratedPlot({
      title: titleMap[selectedGenre] || 'Huyền Thoại Mới',
      desc: `Thể loại ${selectedGenre}: Khởi đầu từ "${cleanIdea}", nhân vật chính tình cờ nhận được cổ vật bí ẩn và bước vào hành trình vượt qua muôn vàn kiếp nạn để viết nên truyền kỳ của riêng mình.`,
    });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <TouchableOpacity style={styles.backRow} onPress={onBackHome}>
        <Text style={styles.backText}>← Truyện của tôi</Text>
      </TouchableOpacity>

      <Text style={styles.heading}>Thiết kế truyện</Text>
      <Text style={styles.subheading}>
        Nhập ý tưởng, chọn thể loại — AI dựng các con đường cốt truyện cho bạn
        chọn.
      </Text>

      <View style={styles.genreWrap}>
        {AI_GENRES.map((genre) => {
          const active = selectedGenre === genre;
          return (
            <TouchableOpacity
              key={genre}
              style={[styles.genrePill, active && styles.genrePillActive]}
              onPress={() => setSelectedGenre(genre)}
            >
              <Text
                style={[styles.genreText, active && styles.genreTextActive]}
              >
                {genre}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <TextInput
        style={styles.ideaInput}
        value={idea}
        onChangeText={setIdea}
        multiline
        placeholder="Nhập ý tưởng cốt truyện của bạn..."
        placeholderTextColor="#64748b"
      />

      <TouchableOpacity style={styles.generateBtn} onPress={handleGenerate}>
        <Text style={styles.generateText}>Tạo cốt truyện</Text>
      </TouchableOpacity>

      <View style={styles.resultCard}>
        <Image
          source={require('../assets/cover_kiemhiep.jpg')}
          style={styles.resultThumb}
          resizeMode="cover"
        />
        <View style={{ flex: 1 }}>
          <Text style={styles.resultTitle}>{generatedPlot.title}</Text>
          <Text style={styles.resultDesc}>{generatedPlot.desc}</Text>
          <TouchableOpacity
            style={styles.listenBtn}
            onPress={() =>
              onListenGenerated({
                id: 'ai-gen',
                title: generatedPlot.title,
                author: 'AI Studio · Quốc Hoàng',
                narrator: 'Giọng đọc AI Neural',
                category: selectedGenre === 'Kiếm hiệp' ? 'Kiếm hiệp' : 'Tiên hiệp',
                rating: '5.0',
                listens: 'Mới tạo',
                coverKey: 'kiemhiep',
                chapters: [
                  {
                    id: 'ai-c1',
                    title: 'Chương 1: Khởi Đầu Nghịch Thiên',
                    duration: 360,
                    excerpt: generatedPlot.desc,
                  },
                ],
              })
            }
          >
            <Text style={styles.listenBtnText}>🎧 Nghe thử bằng giọng AI</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default StoryCreatorTab;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0b0e1c',
  },
  content: {
    padding: 16,
    paddingBottom: 24,
  },
  backRow: {
    marginBottom: 8,
  },
  backText: {
    color: '#fbbf24',
    fontSize: 13,
    fontWeight: '700',
  },
  heading: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '900',
  },
  subheading: {
    color: '#94a3b8',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 6,
    marginBottom: 14,
  },
  genreWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 14,
  },
  genrePill: {
    backgroundColor: '#151932',
    borderWidth: 1,
    borderColor: '#272d52',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  genrePillActive: {
    backgroundColor: '#fbbf24',
    borderColor: '#fde047',
  },
  genreText: {
    color: '#cbd5e1',
    fontSize: 12.5,
    fontWeight: '700',
  },
  genreTextActive: {
    color: '#0f172a',
  },
  ideaInput: {
    backgroundColor: '#13172e',
    borderWidth: 1,
    borderColor: '#262c4e',
    borderRadius: 16,
    padding: 14,
    color: '#f8fafc',
    fontSize: 14,
    minHeight: 96,
    textAlignVertical: 'top',
    marginBottom: 14,
  },
  generateBtn: {
    backgroundColor: '#fbbf24',
    borderRadius: 16,
    paddingVertical: 13,
    alignItems: 'center',
    marginBottom: 18,
  },
  generateText: {
    color: '#0f172a',
    fontSize: 15,
    fontWeight: '900',
  },
  resultCard: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: '#12172b',
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: '#262d4d',
  },
  resultThumb: {
    width: 78,
    height: 112,
    borderRadius: 12,
  },
  resultTitle: {
    color: '#fde047',
    fontSize: 17,
    fontWeight: '900',
    marginBottom: 4,
  },
  resultDesc: {
    color: '#cbd5e1',
    fontSize: 12.5,
    lineHeight: 18,
    marginBottom: 10,
  },
  listenBtn: {
    alignSelf: 'flex-start',
    backgroundColor: '#fb7185',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
  },
  listenBtnText: {
    color: '#ffffff',
    fontSize: 11.5,
    fontWeight: '800',
  },
});
