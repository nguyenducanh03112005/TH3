import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, Alert, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function SearchScreen() {
  const [toan, setToan] = useState('');
  const [ly, setLy] = useState('');
  const [hoa, setHoa] = useState('');
  const [ketQua, setKetQua] = useState<number | null>(null);
  const insets = useSafeAreaInsets();

  const tinhDiem = () => {
    const diemToan = parseFloat(toan);
    const diemLy = parseFloat(ly);
    const diemHoa = parseFloat(hoa);

    if (isNaN(diemToan) || isNaN(diemLy) || isNaN(diemHoa)) {
      Alert.alert('Lỗi', 'Vui lòng nhập điểm hợp lệ cho cả 3 môn.');
      setKetQua(null);
      return;
    }

    const diemTrungBinh = (diemToan + diemLy + diemHoa) / 3;
    setKetQua(diemTrungBinh);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + 20}]}>
      <Text style={styles.title}>Tính Điểm Trung Bình</Text>
      <TextInput
        style={styles.input}
        placeholder="Điểm Toán"
        keyboardType="numeric"
        value={toan}
        onChangeText={setToan}
      />
      <TextInput
        style={styles.input}
        placeholder="Điểm Lý"
        keyboardType="numeric"
        value={ly}
        onChangeText={setLy}
      />
      <TextInput
        style={styles.input}
        placeholder="Điểm Hóa"
        keyboardType="numeric"
        value={hoa}
        onChangeText={setHoa}
      />
      <Pressable style={styles.button} onPress={tinhDiem}>
        <Text style={styles.buttonText}>Tính điểm</Text>
      </Pressable>

      {ketQua !== null && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>Điểm trung bình của bạn là:</Text>
          <Text style={styles.resultScore}>{ketQua.toFixed(2)}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 15,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  button: {
    backgroundColor: '#007BFF',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultContainer: {
    marginTop: 30,
    alignItems: 'center',
  },
  resultText: {
    fontSize: 18,
    color: '#333',
  },
  resultScore: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#007BFF',
    marginTop: 10,
  },
});
