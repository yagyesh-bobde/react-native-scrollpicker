import React, {
  useEffect,
  useRef,
  useImperativeHandle,
  forwardRef,
  useState,
} from 'react';
import {
  Animated,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { ScrollPickerProps, ScrollPickerHandle, ScrollPickerItem } from './types';

const ScrollPicker = forwardRef<ScrollPickerHandle, ScrollPickerProps>(
  (
    {
      dataSource,
      selectedIndex = 0,
      onValueChange,
      itemHeight = 40,
      wrapperHeight,
      highlightColor = '#007AFF',
      highlightBorderWidth = 1,
      highlightBorderRadius = 8,
      highlightWidth = '80%',
      itemTextStyle,
      selectedItemTextStyle,
      wrapperStyle,
      highlightStyle,
      showHighlight = true,
      snapToItem = true,
      animationDuration = 300,
    },
    ref
  ) => {
    const scrollViewRef = useRef<any>(null);
    const currentIndex = useRef(selectedIndex);
    const isScrolling = useRef(false);
    const [visibleSelectedIndex, setVisibleSelectedIndex] = useState(selectedIndex);

    const wrapperH = wrapperHeight || itemHeight * 5;
    const offsetY = (wrapperH - itemHeight) / 2;

    // Scroll to selected index on mount and when selectedIndex changes
    useEffect(() => {
      if (scrollViewRef.current && !isScrolling.current) {
        const targetY = selectedIndex * itemHeight;
        currentIndex.current = selectedIndex;
        setVisibleSelectedIndex(selectedIndex);
        scrollViewRef.current.scrollTo({
          y: targetY,
          animated: false,
        });
      }
    }, [selectedIndex, itemHeight]);

    useImperativeHandle(ref, () => ({
      scrollToIndex: (index: number, animated: boolean = true) => {
        if (scrollViewRef.current && index >= 0 && index < dataSource.length) {
          const targetY = index * itemHeight;
          currentIndex.current = index;
          setVisibleSelectedIndex(index);
          scrollViewRef.current.scrollTo({
            y: targetY,
            animated,
          });
        }
      },
      getCurrentIndex: () => currentIndex.current,
      getCurrentValue: () => dataSource[currentIndex.current],
    }));

    const handleScrollBeginDrag = () => {
      isScrolling.current = true;
    };

    const handleScrollEndDrag = (e: any) => {
      if (!snapToItem) {
        isScrolling.current = false;
        return;
      }

      // Add a small delay to prevent immediate snapping conflicts
      setTimeout(() => {
        if (!isScrolling.current && e?.nativeEvent?.contentOffset) {
          const y = e.nativeEvent.contentOffset.y;
          const index = Math.round(y / itemHeight);
          const targetY = index * itemHeight;

          if (scrollViewRef.current && Math.abs(y - targetY) > 5) {
            scrollViewRef.current.scrollTo({
              y: targetY,
              animated: true,
            });
          }
        }
      }, 100);
    };

    const handleMomentumScrollEnd = (e: any) => {
      if (!e?.nativeEvent?.contentOffset) {
        isScrolling.current = false;
        return;
      }

      const y = e.nativeEvent.contentOffset.y;
      let index = Math.round(y / itemHeight);

      // Ensure index is within bounds
      index = Math.max(0, Math.min(index, dataSource.length - 1));
      const targetY = index * itemHeight;

      // Only snap if snapToItem is enabled and we're not already close
      if (snapToItem) {
        const threshold = 2;
        if (scrollViewRef.current && Math.abs(y - targetY) > threshold) {
          scrollViewRef.current.scrollTo({
            y: targetY,
            animated: true,
          });
        }
      }

      currentIndex.current = index;
      setVisibleSelectedIndex(index);
      isScrolling.current = false;

      if (onValueChange && index >= 0 && index < dataSource.length) {
        onValueChange(dataSource[index], index);
      }
    };

    const handleScroll = (e: any) => {
      if (!e?.nativeEvent?.contentOffset) {
        return;
      }

      const y = e.nativeEvent.contentOffset.y;
      let index = Math.round(y / itemHeight);

      // Ensure index is within bounds
      index = Math.max(0, Math.min(index, dataSource.length - 1));

      currentIndex.current = index;
      setVisibleSelectedIndex(index);
    };

    const renderItem = (item: ScrollPickerItem, index: number) => {
      const isSelected = visibleSelectedIndex === index;

      return (
        <View key={index} style={[styles.itemWrapper, { height: itemHeight }]}>
          <Text
            style={[
              styles.itemText,
              itemTextStyle,
              isSelected && selectedItemTextStyle,
            ]}
          >
            {String(item)}
          </Text>
        </View>
      );
    };

    const highlightViewStyle = [
      styles.highlight,
      {
        top: offsetY,
        height: itemHeight,
        width: highlightWidth,
        borderTopWidth: highlightBorderWidth,
        borderBottomWidth: highlightBorderWidth,
        borderColor: highlightColor,
        borderRadius: highlightBorderRadius,
      },
      highlightStyle,
    ];

    return (
      <View style={[{ height: wrapperH, overflow: 'hidden' }, wrapperStyle]}>
        <Animated.ScrollView
          ref={scrollViewRef}
          showsVerticalScrollIndicator={false}
          snapToInterval={snapToItem ? itemHeight : undefined}
          snapToAlignment="start"
          decelerationRate="fast"
          onScrollBeginDrag={handleScrollBeginDrag}
          onScrollEndDrag={handleScrollEndDrag}
          onMomentumScrollEnd={handleMomentumScrollEnd}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          contentContainerStyle={{
            paddingVertical: offsetY,
          }}
        >
          {dataSource.map(renderItem)}
        </Animated.ScrollView>
        {showHighlight && <View style={highlightViewStyle} pointerEvents="none" />}
      </View>
    );
  }
);

ScrollPicker.displayName = 'ScrollPicker';

export default ScrollPicker;

const styles = StyleSheet.create({
  itemWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemText: {
    color: '#333',
    fontSize: 16,
  },
  highlight: {
    position: 'absolute',
    alignSelf: 'center',
    pointerEvents: 'none',
  },
});