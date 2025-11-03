import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ProfileScreen() {
  const [cardColor, setCardColor] = useState('#FFFFFF');
  const [textColor, setTextColor] = useState('#333333');
  const insets = useSafeAreaInsets();

  const getContrastColor = (hexColor: string) => {
    if (!hexColor || hexColor.length < 7) return '#333333';
    try {
      const r = parseInt(hexColor.substr(1, 2), 16);
      const g = parseInt(hexColor.substr(3, 2), 16);
      const b = parseInt(hexColor.substr(5, 2), 16);
      const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
      return (yiq >= 128) ? '#333333' : '#FFFFFF';
    } catch (e) {
      return '#333333';
    }
  };

  const handleChangeColor = () => {
    const newColor = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    setCardColor(newColor);
    setTextColor(getContrastColor(newColor));
  };
  
  const contentBackgroundColor = textColor === '#FFFFFF' ? 'rgba(0, 0, 0, 0.3)' : 'rgba(255, 255, 255, 0.7)';

  return (
    <View style={[styles.screenContainer, { paddingTop: insets.top }]}>
      <View style={[styles.card, { backgroundColor: cardColor }]}>
        <Image 
          source={require('@/assets/images/ava.jpg')}
          style={[styles.avatar, { borderColor: textColor }]} 
        />
        <View style={[styles.contentWrapper, { backgroundColor: contentBackgroundColor, borderColor: textColor }]}>
            <Text style={[styles.name, { color: textColor }]}>원덕영</Text>
            <Text style={[styles.jobTitle, { color: textColor === '#FFFFFF' ? '#E0E0E0' : 'gray' }]}>대학생</Text>
            <View style={[styles.separator, {backgroundColor: textColor }]} />
            <Text style={[styles.contactInfo, { color: textColor }]}>Email: AnhND.B23CC008@stu.ptit.edu.vn</Text>
        </View>
      </View>

      <Pressable style={styles.button} onPress={handleChangeColor}>
        <Text style={styles.buttonText}>Đổi màu</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f2f5',
  },
  card: {
    width: '90%',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 8,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
    borderWidth: 3,
  },
  contentWrapper: {
    width: '100%',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
  },
  name: {
    fontSize: 26,
    fontWeight: 'bold',
  },
  jobTitle: {
    fontSize: 18,
    marginBottom: 15,
  },
  separator: {
    height: 0.5,
    width: '100%',
    marginVertical: 15,
    opacity: 0.5,
  },
  contactInfo: {
    fontSize: 16,
    textAlign: 'center',
  },
  button: {
    marginTop: 25,
    backgroundColor: '#007BFF',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
