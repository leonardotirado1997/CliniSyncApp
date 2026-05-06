import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

const DAYS = [
  { label: 'Mon 02', day: 2 },
  { label: 'Tue 03', day: 3 },
  { label: 'Wed 04', day: 4 },
  { label: 'Thu 05', day: 5 },
  { label: 'Fri 06', day: 6 },
];

const APPOINTMENTS = [
  { id: '1', time: '09:00 AM', name: 'Sarah Jenkins', desc: 'General Check-up • Room 402', status: 'CONFIRMED', barColor: colors.confirmed },
  { id: '2', time: '10:30 AM', name: 'Mark Thompson', desc: 'Cardiology Consultation • Room 105', status: 'IN PROGRESS', barColor: colors.inProgress },
  { id: '3', time: '01:15 PM', name: 'Emily Chen', desc: 'Follow-up Visit • Room 202', status: 'CANCELED', barColor: colors.canceled },
  { id: '4', time: '03:45 PM', name: 'Robert Wilson', desc: 'Dermatology Scan • Room 301', status: 'PENDING', barColor: colors.pending },
];

const FILTERS = ['All', 'Confirmed', 'Canceled'];

export default function AgendaCompletaScreen() {
  const [selectedDay, setSelectedDay] = useState(5);
  const [selectedFilter, setSelectedFilter] = useState('All');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.logoIcon}>
            <Ionicons name="medical" size={20} color="#fff" />
          </View>
          <Text style={styles.logoText}>CliniSync</Text>
        </View>
        <TouchableOpacity>
          <Ionicons name="search" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.monthRow}>
            <Text style={styles.monthText}>October 2023</Text>
            <TouchableOpacity>
              <Text style={styles.viewMonth}>View Month</Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.daysScroll}>
            {DAYS.map((d) => (
              <TouchableOpacity
                key={d.day}
                style={[styles.dayBtn, selectedDay === d.day && styles.dayBtnActive]}
                onPress={() => setSelectedDay(d.day)}
              >
                <Text style={[styles.dayBtnText, selectedDay === d.day && styles.dayBtnTextActive]}>
                  {d.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.filtersRow}>
            {FILTERS.map((f) => (
              <TouchableOpacity
                key={f}
                style={[styles.filterBtn, selectedFilter === f && styles.filterBtnActive]}
                onPress={() => setSelectedFilter(f)}
              >
                <Text style={[styles.filterText, selectedFilter === f && styles.filterTextActive]}>
                  {f}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.sectionLabel}>TODAY'S APPOINTMENTS</Text>

          {APPOINTMENTS.map((apt) => (
            <View key={apt.id} style={styles.appointmentCard}>
              <View style={[styles.barLeft, { backgroundColor: apt.barColor }]} />
              <View style={styles.appointmentBody}>
                <View style={styles.appointmentHeader}>
                  <Text style={styles.appointmentTime}>{apt.time}</Text>
                  <TouchableOpacity>
                    <Ionicons name="ellipsis-vertical" size={20} color={colors.textSecondary} />
                  </TouchableOpacity>
                </View>
                <Text style={styles.appointmentName}>{apt.name}</Text>
                <Text style={styles.appointmentDesc}>{apt.desc}</Text>
                <View style={[styles.statusTag, { backgroundColor: apt.barColor }]}>
                  <Text style={styles.statusTagText}>{apt.status}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.fab} activeOpacity={0.8}>
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 14,
    paddingTop: Platform.OS === 'ios' ? 14 : 44,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  logoIcon: { marginRight: 10 },
  logoText: { color: '#fff', fontSize: 18, fontWeight: '700' },
  scroll: { flex: 1 },
  content: { padding: 16, paddingBottom: 100 },
  monthRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  monthText: { color: colors.text, fontSize: 18, fontWeight: '600' },
  viewMonth: { color: colors.primary, fontSize: 14, fontWeight: '600' },
  daysScroll: { marginBottom: 16 },
  dayBtn: {
    backgroundColor: colors.backgroundCard,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 10,
    marginRight: 10,
  },
  dayBtnActive: { backgroundColor: colors.primary },
  dayBtnText: { color: colors.text, fontSize: 14, fontWeight: '600' },
  dayBtnTextActive: { color: '#fff' },
  filtersRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  filterBtn: {
    backgroundColor: colors.backgroundCard,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  filterBtnActive: { backgroundColor: colors.primary },
  filterText: { color: colors.text, fontSize: 14 },
  filterTextActive: { color: '#fff' },
  sectionLabel: { color: colors.textSecondary, fontSize: 12, marginBottom: 12, fontWeight: '600' },
  appointmentCard: {
    flexDirection: 'row',
    backgroundColor: colors.backgroundCard,
    borderRadius: 12,
    marginBottom: 10,
    overflow: 'hidden',
  },
  barLeft: { width: 4 },
  appointmentBody: { flex: 1, padding: 14 },
  appointmentHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  appointmentTime: { color: colors.primary, fontSize: 14, fontWeight: '600' },
  appointmentName: { color: colors.text, fontSize: 16, fontWeight: '700', marginBottom: 4 },
  appointmentDesc: { color: colors.textSecondary, fontSize: 13, marginBottom: 8 },
  statusTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusTagText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  fab: {
    position: 'absolute',
    bottom: 90,
    alignSelf: 'center',
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
});
