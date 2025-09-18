import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import ScrollPicker from '../src/ScrollPicker';
import { ScrollPickerHandle } from '../src/types';

const ScrollPickerDemo = () => {
  const [selectedFruit, setSelectedFruit] = useState('Apple');
  const [selectedNumber, setSelectedNumber] = useState(5);
  const [selectedSize, setSelectedSize] = useState('Medium');
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState<Date>(new Date());

  const fruitPickerRef = useRef<ScrollPickerHandle>(null);
  const numberPickerRef = useRef<ScrollPickerHandle>(null);
  const dayPickerRef = useRef<ScrollPickerHandle>(null);
  const monthPickerRef = useRef<ScrollPickerHandle>(null);
  const yearPickerRef = useRef<ScrollPickerHandle>(null);
  const hourPickerRef = useRef<ScrollPickerHandle>(null);
  const minutePickerRef = useRef<ScrollPickerHandle>(null);
  const ampmPickerRef = useRef<ScrollPickerHandle>(null);

  const fruits = [
    'Apple',
    'Banana',
    'Orange',
    'Grape',
    'Mango',
    'Kiwi',
    'Strawberry',
    'Pineapple',
    'Watermelon',
    'Papaya',
    'Peach',
    'Pear',
    'Plum',
    'Pomegranate',
    'Blueberry',
    'Raspberry',
    'Blackberry',
    'Cherry',
    'Lychee',
    'Guava',
  ];
  const numbers = Array.from({ length: 20 }, (_, i) => i + 1);
  const sizes = ['XS', 'Small', 'Medium', 'Large', 'XL', 'XXL'];

  // Date picker data
  const months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 101 }, (_, i) => currentYear - 50 + i); // currentYear-50 .. currentYear+50
  const getDaysInMonth = (year: number, monthIndex: number) => new Date(year, monthIndex + 1, 0).getDate();

  const [selectedDay, setSelectedDay] = useState<number>(selectedDate.getDate());
  const [selectedMonthIndex, setSelectedMonthIndex] = useState<number>(selectedDate.getMonth());
  const [selectedYear, setSelectedYear] = useState<number>(selectedDate.getFullYear());
  const daysInSelectedMonth = getDaysInMonth(selectedYear, selectedMonthIndex);
  const days = Array.from({ length: daysInSelectedMonth }, (_, i) => i + 1);

  // Time picker data (12-hour)
  const hours = Array.from({ length: 12 }, (_, i) => i + 1); // 1..12
  const minutes = Array.from({ length: 60 }, (_, i) => (i < 10 ? `0${i}` : `${i}`));
  const ampm = ['AM', 'PM'];
  const initialHours12 = (() => {
    const h24 = selectedTime.getHours();
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return h12;
  })();
  const initialAMPM = selectedTime.getHours() >= 12 ? 'PM' : 'AM';
  const [selectedHour, setSelectedHour] = useState<number>(initialHours12);
  const [selectedMinute, setSelectedMinute] = useState<string>(
    selectedTime.getMinutes() < 10 ? `0${selectedTime.getMinutes()}` : `${selectedTime.getMinutes()}`
  );
  const [selectedAMPM, setSelectedAMPM] = useState<'AM' | 'PM'>(initialAMPM as 'AM' | 'PM');

  const syncSelectedDate = (d: number, mIndex: number, y: number) => {
    const maxDay = getDaysInMonth(y, mIndex);
    const safeDay = Math.min(d, maxDay);
    const next = new Date(y, mIndex, safeDay);
    setSelectedDay(safeDay);
    setSelectedMonthIndex(mIndex);
    setSelectedYear(y);
    setSelectedDate(next);
  };

  const syncSelectedTime = (h12: number, mm: string, meridiem: 'AM' | 'PM') => {
    const h24 = meridiem === 'AM' ? (h12 === 12 ? 0 : h12) : h12 === 12 ? 12 : h12 + 12;
    const next = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate(), h24, parseInt(mm, 10));
    setSelectedHour(h12);
    setSelectedMinute(mm);
    setSelectedAMPM(meridiem);
    setSelectedTime(next);
  };

  const handleScrollToRandom = () => {
    const randomIndex = Math.floor(Math.random() * fruits.length);
    fruitPickerRef.current?.scrollToIndex(randomIndex);
  };

  const showCurrentValues = () => {
    const fruitIndex = fruitPickerRef.current?.getCurrentIndex();
    const fruitValue = fruitPickerRef.current?.getCurrentValue();
    const numberIndex = numberPickerRef.current?.getCurrentIndex();
    const numberValue = numberPickerRef.current?.getCurrentValue();

    Alert.alert(
      'Current Values',
      `Fruit: ${fruitValue} (index: ${fruitIndex})\nNumber: ${numberValue} (index: ${numberIndex})\nSize: ${selectedSize}`
    );
  };

  const [activeTab, setActiveTab] = useState<'fruits' | 'numbers' | 'sizes' | 'date' | 'time'>('fruits');

  const renderTabs = () => (
    <View style={styles.tabsContainer}>
      {[
        { key: 'fruits', label: 'Fruits' },
        { key: 'numbers', label: 'Numbers' },
        { key: 'sizes', label: 'Sizes' },
        { key: 'date', label: 'Date' },
        { key: 'time', label: 'Time' },
      ].map((t) => {
        const isActive = activeTab === (t.key as typeof activeTab);
        return (
          <TouchableOpacity
            key={t.key}
            style={[styles.tabItem, isActive && styles.tabItemActive]}
            onPress={() => setActiveTab(t.key as typeof activeTab)}
          >
            <Text style={[styles.tabText, isActive && styles.tabTextActive]}>{t.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>ScrollPicker Demo</Text>
      {renderTabs()}

      {activeTab === 'fruits' && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select a Fruit</Text>
          <ScrollPicker
            ref={fruitPickerRef}
            dataSource={fruits}
            selectedIndex={Math.max(0, fruits.indexOf(selectedFruit))}
            onValueChange={(value) => {
              setSelectedFruit(value as string);
            }}
            itemHeight={50}
            wrapperHeight={220}
            highlightColor="#FF6B6B"
            highlightBorderWidth={2}
            highlightBorderRadius={12}
            itemTextStyle={styles.itemText}
            selectedItemTextStyle={styles.selectedItemText}
            wrapperStyle={styles.pickerWrapper}
          />
          <Text style={styles.selectedText}>Selected: {selectedFruit}</Text>
        </View>
      )}

      {activeTab === 'numbers' && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pick a Number</Text>
          <ScrollPicker
            ref={numberPickerRef}
            dataSource={numbers}
            selectedIndex={Math.max(0, numbers.indexOf(selectedNumber))}
            onValueChange={(value) => {
              setSelectedNumber(value as number);
            }}
            itemHeight={40}
            wrapperHeight={200}
            highlightColor="#4ECDC4"
            highlightWidth="60%"
            itemTextStyle={styles.numberText}
            selectedItemTextStyle={styles.selectedNumberText}
          />
          <Text style={styles.selectedText}>Selected: {selectedNumber}</Text>
        </View>
      )}

      {activeTab === 'sizes' && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Choose Size</Text>
          <ScrollPicker
            dataSource={sizes}
            selectedIndex={Math.max(0, sizes.indexOf(selectedSize))}
            onValueChange={(value) => {
              setSelectedSize(value as string);
            }}
            itemHeight={35}
            wrapperHeight={180}
            highlightColor="#9B59B6"
            highlightBorderRadius={8}
            itemTextStyle={styles.sizeText}
            selectedItemTextStyle={styles.selectedSizeText}
            showHighlight={true}
          />
          <Text style={styles.selectedText}>Selected: {selectedSize}</Text>
        </View>
      )}

      {activeTab === 'date' && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pick a Date (ScrollPicker)</Text>
          <Text style={styles.selectedText}>{selectedDate.toDateString()}</Text>
          <View style={styles.rowContainer}>
            <View style={styles.column}>
              <ScrollPicker
                ref={dayPickerRef}
                dataSource={days}
                selectedIndex={Math.max(0, selectedDay - 1)}
                onValueChange={(value) => {
                  syncSelectedDate(value as number, selectedMonthIndex, selectedYear);
                }}
                itemHeight={40}
                wrapperHeight={160}
                highlightColor="#9E9E9E"
              />
              <Text style={styles.columnLabel}>Day</Text>
            </View>
            <View style={styles.column}>
              <ScrollPicker
                ref={monthPickerRef}
                dataSource={months}
                selectedIndex={selectedMonthIndex}
                onValueChange={(_, index) => {
                  syncSelectedDate(selectedDay, index, selectedYear);
                }}
                itemHeight={40}
                wrapperHeight={160}
                highlightColor="#9E9E9E"
              />
              <Text style={styles.columnLabel}>Month</Text>
            </View>
            <View style={styles.column}>
              <ScrollPicker
                ref={yearPickerRef}
                dataSource={years}
                selectedIndex={years.indexOf(selectedYear)}
                onValueChange={(value) => {
                  syncSelectedDate(selectedDay, selectedMonthIndex, value as number);
                }}
                itemHeight={40}
                wrapperHeight={160}
                highlightColor="#9E9E9E"
              />
              <Text style={styles.columnLabel}>Year</Text>
            </View>
          </View>
        </View>
      )}

      {activeTab === 'time' && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pick a Time (ScrollPicker)</Text>
          <Text style={styles.selectedText}>{`${selectedHour}:${selectedMinute} ${selectedAMPM}`}</Text>
          <View style={styles.rowContainer}>
            <View style={styles.column}>
              <ScrollPicker
                ref={hourPickerRef}
                dataSource={hours}
                selectedIndex={Math.max(0, hours.indexOf(selectedHour))}
                onValueChange={(value) => {
                  syncSelectedTime(value as number, selectedMinute, selectedAMPM);
                }}
                itemHeight={40}
                wrapperHeight={160}
                highlightColor="#9E9E9E"
              />
              <Text style={styles.columnLabel}>Hour</Text>
            </View>
            <View style={styles.column}>
              <ScrollPicker
                ref={minutePickerRef}
                dataSource={minutes}
                selectedIndex={Math.max(0, minutes.indexOf(selectedMinute))}
                onValueChange={(value, index) => {
                  const mm = minutes[index];
                  syncSelectedTime(selectedHour, mm, selectedAMPM);
                }}
                itemHeight={40}
                wrapperHeight={160}
                highlightColor="#9E9E9E"
              />
              <Text style={styles.columnLabel}>Minute</Text>
            </View>
            <View style={styles.column}>
              <ScrollPicker
                ref={ampmPickerRef}
                dataSource={ampm}
                selectedIndex={ampm.indexOf(selectedAMPM)}
                onValueChange={(value) => {
                  syncSelectedTime(selectedHour, selectedMinute, value as 'AM' | 'PM');
                }}
                itemHeight={40}
                wrapperHeight={160}
                highlightColor="#9E9E9E"
              />
              <Text style={styles.columnLabel}>AM/PM</Text>
            </View>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    padding: 20,
  },
  // removed scrollContent as ScrollView is no longer used
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#2C3E50',
  },
  section: {
    marginBottom: 30,
    alignItems: 'center',
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 10,
  },
  column: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 6,
  },
  columnLabel: {
    marginTop: 8,
    fontSize: 12,
    color: '#7F8C8D',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    color: '#34495E',
  },
  pickerWrapper: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  itemText: {
    fontSize: 16,
    color: '#7F8C8D',
    fontWeight: '400',
  },
  selectedItemText: {
    fontSize: 18,
    color: '#FF6B6B',
    fontWeight: '600',
  },
  numberText: {
    fontSize: 20,
    color: '#95A5A6',
    fontFamily: 'monospace',
  },
  selectedNumberText: {
    fontSize: 24,
    color: '#4ECDC4',
    fontWeight: 'bold',
    fontFamily: 'monospace',
  },
  sizeText: {
    fontSize: 14,
    color: '#BDC3C7',
    fontWeight: '500',
  },
  selectedSizeText: {
    fontSize: 16,
    color: '#9B59B6',
    fontWeight: 'bold',
  },
  selectedText: {
    marginTop: 10,
    fontSize: 16,
    color: '#2C3E50',
    fontWeight: '500',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },
  tabsContainer: {
    flexDirection: 'row',
    marginBottom: 12,
    backgroundColor: '#E9ECEF',
    borderRadius: 10,
    padding: 4,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  tabItemActive: {
    backgroundColor: '#FFFFFF',
  },
  tabText: {
    color: '#5C6B73',
    fontWeight: '600',
  },
  tabTextActive: {
    color: '#2C3E50',
  },
  button: {
    backgroundColor: '#3498DB',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    minWidth: 120,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default ScrollPickerDemo;