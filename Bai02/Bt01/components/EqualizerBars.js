import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

/**
 * Hiển thị 3 cột sóng âm thanh chuyển động bằng Animated API khi đang phát audio.
 */
const EqualizerBars = ({ isPlaying, color = '#fb7185' }) => {
  const bars = useRef([
    new Animated.Value(0.35),
    new Animated.Value(0.7),
    new Animated.Value(0.45),
  ]).current;

  useEffect(() => {
    if (!isPlaying) {
      bars.forEach((b) => b.stopAnimation());
      Animated.parallel(
        bars.map((b, idx) =>
          Animated.timing(b, {
            toValue: idx === 1 ? 0.4 : 0.25,
            duration: 180,
            useNativeDriver: false,
          })
        )
      ).start();
      return;
    }

    const loops = bars.map((bar, idx) =>
      Animated.loop(
        Animated.sequence([
          Animated.timing(bar, {
            toValue: 1,
            duration: 280 + idx * 110,
            useNativeDriver: false,
          }),
          Animated.timing(bar, {
            toValue: 0.25,
            duration: 260 + idx * 90,
            useNativeDriver: false,
          }),
        ])
      )
    );

    loops.forEach((anim) => anim.start());
    return () => loops.forEach((anim) => anim.stop());
  }, [isPlaying, bars]);

  return (
    <View style={styles.row}>
      {bars.map((val, idx) => (
        <Animated.View
          key={idx}
          style={[
            styles.bar,
            {
              backgroundColor: color,
              height: val.interpolate({
                inputRange: [0, 1],
                outputRange: [4, 16],
              }),
            },
          ]}
        />
      ))}
    </View>
  );
};

export default EqualizerBars;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 2.5,
    height: 16,
  },
  bar: {
    width: 3,
    borderRadius: 999,
  },
});
