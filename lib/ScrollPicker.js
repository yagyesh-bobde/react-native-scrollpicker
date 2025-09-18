"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importStar(require("react"));
const react_native_1 = require("react-native");
const ScrollPicker = (0, react_1.forwardRef)(({ dataSource, selectedIndex = 0, onValueChange, itemHeight = 40, wrapperHeight, highlightColor = '#007AFF', highlightBorderWidth = 1, highlightBorderRadius = 8, highlightWidth = '80%', itemTextStyle, selectedItemTextStyle, wrapperStyle, highlightStyle, showHighlight = true, snapToItem = true, animationDuration = 300, }, ref) => {
    const scrollViewRef = (0, react_1.useRef)(null);
    const currentIndex = (0, react_1.useRef)(selectedIndex);
    const isScrolling = (0, react_1.useRef)(false);
    const [visibleSelectedIndex, setVisibleSelectedIndex] = (0, react_1.useState)(selectedIndex);
    const wrapperH = wrapperHeight || itemHeight * 5;
    const offsetY = (wrapperH - itemHeight) / 2;
    // Scroll to selected index on mount and when selectedIndex changes
    (0, react_1.useEffect)(() => {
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
    (0, react_1.useImperativeHandle)(ref, () => ({
        scrollToIndex: (index, animated = true) => {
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
    const handleScrollEndDrag = (e) => {
        if (!snapToItem) {
            isScrolling.current = false;
            return;
        }
        // Add a small delay to prevent immediate snapping conflicts
        setTimeout(() => {
            var _a;
            if (!isScrolling.current && ((_a = e === null || e === void 0 ? void 0 : e.nativeEvent) === null || _a === void 0 ? void 0 : _a.contentOffset)) {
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
    const handleMomentumScrollEnd = (e) => {
        var _a;
        if (!((_a = e === null || e === void 0 ? void 0 : e.nativeEvent) === null || _a === void 0 ? void 0 : _a.contentOffset)) {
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
    const handleScroll = (e) => {
        var _a;
        if (!((_a = e === null || e === void 0 ? void 0 : e.nativeEvent) === null || _a === void 0 ? void 0 : _a.contentOffset)) {
            return;
        }
        const y = e.nativeEvent.contentOffset.y;
        let index = Math.round(y / itemHeight);
        // Ensure index is within bounds
        index = Math.max(0, Math.min(index, dataSource.length - 1));
        currentIndex.current = index;
        setVisibleSelectedIndex(index);
    };
    const renderItem = (item, index) => {
        const isSelected = visibleSelectedIndex === index;
        return (<react_native_1.View key={index} style={[styles.itemWrapper, { height: itemHeight }]}>
          <react_native_1.Text style={[
                styles.itemText,
                itemTextStyle,
                isSelected && selectedItemTextStyle,
            ]}>
            {String(item)}
          </react_native_1.Text>
        </react_native_1.View>);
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
    return (<react_native_1.View style={[{ height: wrapperH, overflow: 'hidden' }, wrapperStyle]}>
        <react_native_1.Animated.ScrollView ref={scrollViewRef} showsVerticalScrollIndicator={false} snapToInterval={snapToItem ? itemHeight : undefined} snapToAlignment="start" decelerationRate="fast" onScrollBeginDrag={handleScrollBeginDrag} onScrollEndDrag={handleScrollEndDrag} onMomentumScrollEnd={handleMomentumScrollEnd} onScroll={handleScroll} scrollEventThrottle={16} contentContainerStyle={{
            paddingVertical: offsetY,
        }}>
          {dataSource.map(renderItem)}
        </react_native_1.Animated.ScrollView>
        {showHighlight && <react_native_1.View style={highlightViewStyle} pointerEvents="none"/>}
      </react_native_1.View>);
});
ScrollPicker.displayName = 'ScrollPicker';
exports.default = ScrollPicker;
const styles = react_native_1.StyleSheet.create({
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
