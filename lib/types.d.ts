import { TextStyle, ViewStyle } from 'react-native';
export type ScrollPickerItem = string | number;
export interface ScrollPickerProps<T extends ScrollPickerItem = ScrollPickerItem> {
    /** Array of items to display in the picker */
    dataSource: T[];
    /** Index of the initially selected item */
    selectedIndex?: number;
    /** Callback fired when the selected value changes */
    onValueChange?: (value: T | undefined, index: number) => void;
    /** Height of each item in the picker */
    itemHeight?: number;
    /** Total height of the picker wrapper */
    wrapperHeight?: number;
    /** Color of the selection highlight border */
    highlightColor?: string;
    /** Width of the selection highlight border */
    highlightBorderWidth?: number;
    /** Border radius of the selection highlight */
    highlightBorderRadius?: number;
    /** Width of the highlight view (percentage string like "50%" or number) */
    highlightWidth?: string | number;
    /** Text style for all items */
    itemTextStyle?: TextStyle;
    /** Text style for the currently selected item */
    selectedItemTextStyle?: TextStyle;
    /** Style for the picker wrapper container */
    wrapperStyle?: ViewStyle;
    /** Style for the selection highlight overlay */
    highlightStyle?: ViewStyle;
    /** Whether to show selection highlight */
    showHighlight?: boolean;
    /** Snap behavior - whether to snap to items */
    snapToItem?: boolean;
    /** Animation duration for programmatic scrolling (ms) */
    animationDuration?: number;
}
export interface ScrollPickerHandle {
    /** Scroll to a specific index */
    scrollToIndex: (index: number, animated?: boolean) => void;
    /** Get the currently selected index */
    getCurrentIndex: () => number;
    /** Get the currently selected value */
    getCurrentValue: () => ScrollPickerItem | undefined;
}
