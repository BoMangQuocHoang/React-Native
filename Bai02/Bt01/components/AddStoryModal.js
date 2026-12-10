import React, { useEffect, useState } from 'react';
import {
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  CATEGORIES,
  getYouTubeThumbnail,
  resolveStoryCover,
} from '../data/stories';

const GENRE_OPTIONS = CATEGORIES.filter((c) => c !== 'Tất cả');
const LOCAL_COVERS = [
  { key: 'tutien', label: 'AI Tu tiên' },
  { key: 'kiemhiep', label: 'AI Kiếm hiệp' },
  { key: 'hero', label: 'AI Tai nghe' },
];

const AddStoryModal = ({
  visible,
  initialUrl,
  editingStory,
  onClose,
  onSaveStory,
}) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [narrator, setNarrator] = useState('YouTube / AI Voice');
  const [category, setCategory] = useState('Tiên hiệp');
  const [externalUrl, setExternalUrl] = useState('');
  const [coverUri, setCoverUri] = useState('');
  const [coverKey, setCoverKey] = useState('tutien');
  const [excerpt, setExcerpt] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const isEditing = Boolean(editingStory);

  useEffect(() => {
    if (!visible) return;
    setErrorMsg('');

    if (editingStory) {
      setTitle(editingStory.title || '');
      setAuthor(editingStory.author || '');
      setNarrator(editingStory.narrator || 'YouTube / AI Voice');
      setCategory(editingStory.category || 'Tiên hiệp');
      setExternalUrl(editingStory.externalUrl || '');
      setCoverUri(editingStory.coverUri || '');
      setCoverKey(editingStory.coverKey || 'tutien');
      setExcerpt(editingStory.chapters?.[0]?.excerpt || '');
      return;
    }

    setTitle('');
    setAuthor('');
    setNarrator('YouTube / AI Voice');
    setCategory('Tiên hiệp');
    setCoverKey('tutien');
    setExcerpt('');
    if (initialUrl) {
      setExternalUrl(initialUrl);
      setCoverUri(getYouTubeThumbnail(initialUrl) || '');
    } else {
      setExternalUrl('');
      setCoverUri('');
    }
  }, [visible, initialUrl, editingStory]);

  const ytThumb = getYouTubeThumbnail(externalUrl);

  const handleUrlChange = (text) => {
    setExternalUrl(text);
    const thumb = getYouTubeThumbnail(text);
    if (thumb) {
      setCoverUri(thumb);
    }
  };

  const handleReset = () => {
    setTitle('');
    setAuthor('');
    setNarrator('YouTube / AI Voice');
    setCategory('Tiên hiệp');
    setExternalUrl('');
    setCoverUri('');
    setCoverKey('tutien');
    setExcerpt('');
    setErrorMsg('');
  };

  const handleSubmit = () => {
    if (!title.trim()) {
      setErrorMsg('Vui lòng nhập tên truyện trước khi lưu.');
      return;
    }

    const cleanUrl = externalUrl.trim();
    const cleanCoverUri = coverUri.trim() || ytThumb || '';
    const cleanExcerpt =
      excerpt.trim() ||
      (cleanUrl
        ? `Truyện được thêm từ liên kết ngoài: ${cleanUrl}. Bấm nút "Mở nghe nguồn YouTube / Link gốc" bên dưới để phát trực tiếp.`
        : 'Nội dung chương 1 đang sẵn sàng phát bằng giọng đọc AI.');

    const existingChapters = editingStory?.chapters || [];
    const firstChapter = existingChapters[0] || {
      id: 'ch-1',
      duration: 420,
    };
    const updatedChapters = [
      {
        ...firstChapter,
        title:
          editingStory?.chapters?.[0]?.title ||
          (cleanUrl ? 'Tập 1 · Nguồn YouTube / Link' : 'Chương 1: Mở đầu'),
        excerpt: cleanExcerpt,
      },
      ...existingChapters.slice(1),
    ];

    onSaveStory({
      id: editingStory?.id || `custom-${Date.now()}`,
      title: title.trim(),
      author: author.trim() || 'Sưu tầm',
      narrator: narrator.trim() || 'AI Voice',
      category,
      rating: editingStory?.rating || '5.0',
      listens: editingStory?.listens || 'Mới thêm',
      coverKey,
      coverUri: cleanCoverUri,
      externalUrl: cleanUrl,
      chapters: updatedChapters,
    });

    handleReset();
    onClose();
  };

  const previewSource = resolveStoryCover({ coverUri, coverKey });

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <View style={styles.topBar}>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.cancelText}>Hủy</Text>
            </TouchableOpacity>
            <Text style={styles.headerTitle}>
              {isEditing ? '✏️ Chỉnh sửa truyện' : '+ Thêm truyện mới'}
            </Text>
            <TouchableOpacity onPress={handleSubmit}>
              <Text style={styles.saveText}>Lưu</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            style={styles.formScroll}
            showsVerticalScrollIndicator={false}
          >
            {/* Xem trước ảnh bìa */}
            <View style={styles.previewCard}>
              <Image
                source={previewSource}
                style={styles.previewImg}
                resizeMode="cover"
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.previewLabel}>ẢNH BÌA XEM TRƯỚC</Text>
                <Text style={styles.previewHint}>
                  {ytThumb
                    ? '✓ Đã nhận diện link YouTube và tự lấy ảnh thumbnail.'
                    : coverUri.trim().startsWith('http')
                      ? '✓ Đang dùng ảnh bìa từ đường link bạn nhập.'
                      : 'Đang dùng ảnh AI có sẵn (có thể dán link YouTube hoặc link ảnh bên dưới).'}
                </Text>
              </View>
            </View>

            {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}

            <Text style={styles.label}>Link YouTube hoặc link truyện</Text>
            <View style={styles.urlRow}>
              <TextInput
                style={[styles.input, { flex: 1, marginBottom: 0 }]}
                value={externalUrl}
                onChangeText={handleUrlChange}
                placeholder="https://www.youtube.com/watch?v=..."
                placeholderTextColor="#64748b"
                autoCapitalize="none"
              />
              <TouchableOpacity
                style={styles.sampleBtn}
                onPress={() =>
                  handleUrlChange('https://www.youtube.com/watch?v=jfKfPfyJRdk')
                }
              >
                <Text style={styles.sampleBtnText}>Mẫu YT</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.label}>Tên truyện *</Text>
            <TextInput
              style={styles.input}
              value={title}
              onChangeText={(t) => {
                setTitle(t);
                if (errorMsg) setErrorMsg('');
              }}
              placeholder="Ví dụ: Đấu Phá Thương Khung (Audio)"
              placeholderTextColor="#64748b"
            />

            <View style={styles.twoCol}>
              <View style={{ flex: 1 }}>
                <Text style={styles.label}>Tác giả / Kênh</Text>
                <TextInput
                  style={styles.input}
                  value={author}
                  onChangeText={setAuthor}
                  placeholder="Tên tác giả hoặc kênh"
                  placeholderTextColor="#64748b"
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.label}>Giọng đọc / MC</Text>
                <TextInput
                  style={styles.input}
                  value={narrator}
                  onChangeText={setNarrator}
                  placeholder="AI Voice / Tên MC"
                  placeholderTextColor="#64748b"
                />
              </View>
            </View>

            <Text style={styles.label}>Thể loại</Text>
            <View style={styles.chipWrap}>
              {GENRE_OPTIONS.map((item) => {
                const active = category === item;
                return (
                  <TouchableOpacity
                    key={item}
                    style={[styles.chip, active && styles.chipActive]}
                    onPress={() => setCategory(item)}
                  >
                    <Text
                      style={[styles.chipText, active && styles.chipTextActive]}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={styles.label}>Link ảnh bìa tùy chỉnh (tùy chọn)</Text>
            <TextInput
              style={styles.input}
              value={coverUri}
              onChangeText={setCoverUri}
              placeholder="https://... (.jpg, .png) hoặc tự động từ YouTube"
              placeholderTextColor="#64748b"
              autoCapitalize="none"
            />

            <Text style={styles.label}>Hoặc chọn nhanh ảnh bìa AI có sẵn</Text>
            <View style={styles.chipWrap}>
              {LOCAL_COVERS.map((c) => {
                const active = !coverUri.trim() && coverKey === c.key;
                return (
                  <TouchableOpacity
                    key={c.key}
                    style={[styles.chip, active && styles.chipActive]}
                    onPress={() => {
                      setCoverUri('');
                      setCoverKey(c.key);
                    }}
                  >
                    <Text
                      style={[styles.chipText, active && styles.chipTextActive]}
                    >
                      {c.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={styles.label}>Tóm tắt / Đoạn mở đầu</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={excerpt}
              onChangeText={setExcerpt}
              multiline
              placeholder="Nhập mô tả ngắn hoặc trích đoạn chương 1..."
              placeholderTextColor="#64748b"
            />

            <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
              <Text style={styles.submitText}>
                {isEditing
                  ? '💾 Lưu thay đổi truyện'
                  : '+ Thêm vào danh sách truyện'}
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

export default AddStoryModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(5, 8, 18, 0.88)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#0e1627',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '92%',
    borderTopWidth: 1,
    borderColor: '#253552',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#1b2740',
  },
  cancelText: {
    color: '#94a3b8',
    fontSize: 14,
    fontWeight: '700',
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 15.5,
    fontWeight: '900',
  },
  saveText: {
    color: '#fb7185',
    fontSize: 14.5,
    fontWeight: '900',
  },
  formScroll: {
    padding: 16,
  },
  previewCard: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: '#131c2e',
    borderRadius: 14,
    padding: 10,
    borderWidth: 1,
    borderColor: '#23324d',
    alignItems: 'center',
    marginBottom: 14,
  },
  previewImg: {
    width: 64,
    height: 84,
    borderRadius: 10,
    backgroundColor: '#0b111e',
  },
  previewLabel: {
    color: '#fbbf24',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.7,
    marginBottom: 4,
  },
  previewHint: {
    color: '#cbd5e1',
    fontSize: 12,
    lineHeight: 17,
  },
  errorText: {
    color: '#fda4af',
    backgroundColor: 'rgba(225, 29, 72, 0.18)',
    borderWidth: 1,
    borderColor: '#fb7185',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 12.5,
    fontWeight: '700',
    marginBottom: 12,
  },
  label: {
    color: '#cbd5e1',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 6,
  },
  urlRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  sampleBtn: {
    backgroundColor: '#1e293b',
    borderWidth: 1,
    borderColor: '#334155',
    paddingHorizontal: 12,
    height: 42,
    borderRadius: 11,
    justifyContent: 'center',
  },
  sampleBtnText: {
    color: '#fbbf24',
    fontSize: 12,
    fontWeight: '800',
  },
  input: {
    backgroundColor: '#131c2e',
    borderWidth: 1,
    borderColor: '#23324d',
    borderRadius: 11,
    paddingHorizontal: 12,
    height: 42,
    color: '#f8fafc',
    fontSize: 13,
    marginBottom: 12,
  },
  twoCol: {
    flexDirection: 'row',
    gap: 10,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  chip: {
    backgroundColor: '#131c2e',
    borderWidth: 1,
    borderColor: '#23324d',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  chipActive: {
    backgroundColor: '#fb7185',
    borderColor: '#fda4af',
  },
  chipText: {
    color: '#94a3b8',
    fontSize: 12,
    fontWeight: '700',
  },
  chipTextActive: {
    color: '#ffffff',
  },
  textArea: {
    height: 76,
    paddingTop: 10,
    textAlignVertical: 'top',
  },
  submitBtn: {
    backgroundColor: '#fb7185',
    borderRadius: 14,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 28,
  },
  submitText: {
    color: '#ffffff',
    fontSize: 14.5,
    fontWeight: '900',
  },
});
