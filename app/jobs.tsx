import React, { useState, useEffect } from 'react';
import {
  StyleSheet, Text, View, TextInput, Pressable, FlatList, Alert, Keyboard, Platform
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Job {
  id: string;
  text: string;
  createdAt: string;
  deadline: string | null;
  isDone: boolean;
}

const formatDate = (date: Date) => date.toLocaleDateString('vi-VN');
const formatTime = (date: Date) => date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });

const STORAGE_KEY = '@jobs_data_v3';

export default function JobsScreen() {
  const insets = useSafeAreaInsets();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  
  const [currentJob, setCurrentJob] = useState('');
  const [newDeadline, setNewDeadline] = useState<Date | null>(null);

  const [editingJobId, setEditingJobId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');
  const [editingDeadline, setEditingDeadline] = useState<Date | null>(null);

  const [showPicker, setShowPicker] = useState(false);
  const [pickerMode, setPickerMode] = useState<'date' | 'time'>('date');
  const [pickerTarget, setPickerTarget] = useState<'new' | 'edit'>('new');

  useEffect(() => {
    const loadJobs = async () => {
      try {
        const storedJobs = await AsyncStorage.getItem(STORAGE_KEY);
        if (storedJobs) setJobs(JSON.parse(storedJobs));
      } catch (e) { Alert.alert('Lỗi', 'Không thể tải dữ liệu công việc.'); }
      finally { setIsDataLoaded(true); }
    };
    loadJobs();
  }, []);

  useEffect(() => {
    if (isDataLoaded) {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
    }
  }, [jobs, isDataLoaded]);

  const handleAddJob = () => {
    if (currentJob.trim() === '') return Alert.alert('Lỗi', 'Tên công việc không được để trống.');
    const newJob: Job = {
        id: Date.now().toString(),
        text: currentJob.trim(),
        createdAt: new Date().toISOString(),
        deadline: newDeadline ? newDeadline.toISOString() : null,
        isDone: false
    };
    setJobs(prev => [newJob, ...prev]);
    setCurrentJob('');
    setNewDeadline(null);
    Keyboard.dismiss();
  };

  const handleDeleteJob = (id: string) => setJobs(prev => prev.filter(j => j.id !== id));
  const handleToggleDone = (id: string) => setJobs(prev => prev.map(j => (j.id === id ? { ...j, isDone: !j.isDone } : j)));

  const handleStartEditing = (job: Job) => {
    setEditingJobId(job.id);
    setEditingText(job.text);
    setEditingDeadline(job.deadline ? new Date(job.deadline) : null);
  };

  const handleSaveEditing = (id: string) => {
    if (editingText.trim() === '') return Alert.alert('Lỗi', 'Tên công việc không được để trống.');
    setJobs(prev => prev.map(j => (j.id === id ? { ...j, text: editingText.trim(), deadline: editingDeadline ? editingDeadline.toISOString() : null, createdAt: new Date().toISOString() } : j)));
    setEditingJobId(null);
  };

  const onPickerChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    setShowPicker(false);
    if (event.type === 'set' && selectedDate) {
      const targetDate = pickerTarget === 'new' ? newDeadline : editingDeadline;
      const finalDate = targetDate ? new Date(targetDate) : new Date();

      if (pickerMode === 'date') {
        finalDate.setFullYear(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate());
      } else {
        finalDate.setHours(selectedDate.getHours());
        finalDate.setMinutes(selectedDate.getMinutes());
      }
      
      if (pickerTarget === 'new') setNewDeadline(finalDate);
      else setEditingDeadline(finalDate);
    }
  };

  const openPicker = (target: 'new' | 'edit', mode: 'date' | 'time') => {
    setPickerTarget(target);
    setPickerMode(mode);
    setShowPicker(true);
  };

  const renderJobItem = ({ item }: { item: Job }) => {
    const isEditing = editingJobId === item.id;
    const deadlineDate = item.deadline ? new Date(item.deadline) : null;

    return (
        <View style={styles.jobItem}>
            <Pressable onPress={() => handleToggleDone(item.id)} style={styles.checkIcon}><Ionicons name={item.isDone ? "checkbox" : "square-outline"} size={24} color={item.isDone ? '#007BFF' : '#888'} /></Pressable>
            <View style={styles.jobContent}>
                {isEditing ? <TextInput style={styles.editingInput} value={editingText} onChangeText={setEditingText} autoFocus /> : <Text style={[styles.jobText, item.isDone && styles.doneText]}>{item.text}</Text>}
                <View style={styles.timeContainer}>
                {isEditing ? (
                    <View style={styles.editTimeWrapper}>
                        <Pressable style={styles.datePickerButton} onPress={() => openPicker('edit', 'date')}><Ionicons name="calendar-outline" size={14} /><Text style={styles.timeText}> {editingDeadline ? formatDate(editingDeadline) : 'Ngày'}</Text></Pressable>
                        {editingDeadline && <Pressable style={styles.datePickerButton} onPress={() => openPicker('edit', 'time')}><Ionicons name="time-outline" size={14} /><Text style={styles.timeText}> {formatTime(editingDeadline)}</Text></Pressable>}
                    </View>
                ) : (
                    deadlineDate && <Text style={styles.timeText}>Hạn: {formatDate(deadlineDate)} {formatTime(deadlineDate)}</Text>
                )}
                </View>
            </View>
            <View style={styles.actionIcons}>
                {isEditing ? <Pressable onPress={() => handleSaveEditing(item.id)}><Ionicons name="checkmark-done-sharp" size={24} color="#28a745" /></Pressable> : <Pressable onPress={() => handleStartEditing(item)} style={{marginRight: 10}}><Ionicons name="pencil" size={20} color="#ffc107" /></Pressable>}
                <Pressable onPress={() => handleDeleteJob(item.id)}><Ionicons name="trash-bin-outline" size={22} color="#FF3B30" /></Pressable>
            </View>
        </View>
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
        {showPicker && <DateTimePicker value={(pickerTarget === 'new' ? newDeadline : editingDeadline) || new Date()} mode={pickerMode} display="default" onChange={onPickerChange} minimumDate={new Date()} />}

      <Text style={styles.header}>Quản lý Công việc</Text>
      <View style={styles.inputSection}>
        <TextInput style={styles.input} placeholder="Tên công việc..." value={currentJob} onChangeText={setCurrentJob}/>
        <View style={styles.deadlineSection}>
            <Pressable style={styles.datePickerButton} onPress={() => openPicker('new', 'date')}><Ionicons name="calendar-outline" size={18} color="#555" /><Text style={styles.buttonTextSmall}> {newDeadline ? formatDate(newDeadline) : 'Ngày'}</Text></Pressable>
            {newDeadline && <Pressable style={styles.datePickerButton} onPress={() => openPicker('new', 'time')}><Ionicons name="time-outline" size={18} color="#555" /><Text style={styles.buttonTextSmall}> {formatTime(newDeadline)}</Text></Pressable>}
        </View>
      </View>
      <Pressable style={styles.addButton} onPress={handleAddJob}><Text style={styles.addButtonText}>Thêm Công Việc</Text></Pressable>

      <FlatList data={jobs} renderItem={renderJobItem} keyExtractor={(item) => item.id} ListEmptyComponent={<Text style={styles.emptyText}>Chưa có công việc nào.</Text>} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginVertical: 15 },
  inputSection: { paddingHorizontal: 20 },
  input: { height: 45, borderColor: '#ccc', borderWidth: 1, borderRadius: 8, paddingHorizontal: 15, backgroundColor: '#fff' },
  deadlineSection: { flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', marginTop: 10 },
  addButton: { margin: 20, marginTop: 15, backgroundColor: '#007BFF', paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  addButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  jobItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 15, marginVertical: 5, marginHorizontal: 20, borderRadius: 8, borderWidth: 1, borderColor: '#e0e0e0' },
  checkIcon: { marginRight: 15 },
  jobContent: { flex: 1 },
  jobText: { fontSize: 16 },
  doneText: { textDecorationLine: 'line-through', color: '#aaa' },
  editingInput: { fontSize: 16, borderColor: '#007BFF', borderWidth: 1, borderRadius: 5, padding: 5 },
  timeContainer: { marginTop: 5 },
  timeText: { fontSize: 12, color: 'gray' },
  buttonTextSmall: { fontSize: 14, color: '#333' },
  editTimeWrapper: { flexDirection: 'row', alignItems: 'center', marginTop: 5},
  datePickerButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#e9e9e9', paddingVertical: 4, paddingHorizontal: 8, borderRadius: 5, marginLeft: 5 },
  actionIcons: { flexDirection: 'row', alignItems: 'center' },
  emptyText: { textAlign: 'center', marginTop: 50, color: 'gray' },
});
