import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

const SPECIALTIES = ['All Doctors', 'Cardiology', 'Neurology'];

const DOCTORS = [
  { id: '1', name: 'Dr. Marcus Thorne', specialty: 'Senior Cardiologist', rating: 4.9, reviews: 120, experience: '10 yrs+', status: 'online' as const },
  { id: '2', name: 'Dr. Elena Rodriguez', specialty: 'Pediatric Specialist', rating: 4.8, reviews: 95, experience: '8 yrs+', status: 'online' as const },
  { id: '3', name: 'Dr. Julian Chen', specialty: 'Neurologist', rating: 5.0, reviews: 210, experience: '15 yrs+', status: 'offline' as const },
  { id: '4', name: 'Dr. Sarah Jenkins', specialty: 'Dermatologist', rating: 4.7, reviews: 142, experience: '6 yrs+', status: 'online' as const },
  { id: '5', name: 'Dr. Robert Vance', specialty: 'Orthopedic Surgeon', rating: 4.9, reviews: 188, experience: '12 yrs+', status: 'away' as const },
];

function statusColor(s: 'online' | 'away' | 'offline'): string {
  if (s === 'online') return colors.statusOnline;
  if (s === 'away') return colors.statusAway;
  return colors.statusOffline;
}

export default function DoctorsScreen() {
  const [selectedSpec, setSelectedSpec] = useState('All Doctors');
  const [search, setSearch] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.logoIcon}>
            <Ionicons name="medical" size={22} color="#fff" />
          </View>
          <Text style={styles.logoText}>CliniSync</Text>
        </View>
        <TouchableOpacity>
          <Ionicons name="notifications-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={20} color={colors.textSecondary} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search doctors, specialties, or clinics..."
              placeholderTextColor={colors.textMuted}
              value={search}
              onChangeText={setSearch}
            />
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.specRow}>
            {SPECIALTIES.map((s) => (
              <TouchableOpacity
                key={s}
                style={[styles.specChip, selectedSpec === s && styles.specChipActive]}
                onPress={() => setSelectedSpec(s)}
              >
                <Text style={[styles.specChipText, selectedSpec === s && styles.specChipTextActive]}>
                  {s}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>AVAILABLE SPECIALISTS</Text>
            <Text style={styles.count}>24 found</Text>
          </View>

          {DOCTORS.map((doc) => (
            <View key={doc.id} style={styles.doctorCard}>
              <View style={styles.avatarWrap}>
                <View style={styles.avatarPlaceholder}>
                  <Text style={styles.avatarText}>{doc.name.replace('Dr. ', '').split(' ').map((n) => n[0]).join('')}</Text>
                </View>
                <View style={[styles.statusDot, { backgroundColor: statusColor(doc.status) }]} />
              </View>
              <View style={styles.doctorInfo}>
                <View style={styles.doctorHeader}>
                  <View style={styles.doctorNameWrap}>
                    <Text style={styles.doctorName}>{doc.name}</Text>
                    <Text style={styles.specialty}>{doc.specialty}</Text>
                  </View>
                  <TouchableOpacity style={styles.scheduleBtn}>
                    <Text style={styles.scheduleBtnText}>Schedule</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.statsRow}>
                  <View style={styles.stat}>
                    <Ionicons name="star" size={14} color="#fbbf24" />
                    <Text style={styles.statText}>{doc.rating} ({doc.reviews})</Text>
                  </View>
                  <View style={styles.stat}>
                    <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
                    <Text style={styles.statText}>{doc.experience}</Text>
                  </View>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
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
  logoIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  logoText: { color: '#fff', fontSize: 18, fontWeight: '700' },
  scroll: { flex: 1 },
  content: { padding: 16, paddingBottom: 100 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundCard,
    borderRadius: 12,
    paddingHorizontal: 14,
    gap: 10,
    marginBottom: 16,
  },
  searchInput: { flex: 1, color: colors.text, fontSize: 15, paddingVertical: 14 },
  specRow: { marginBottom: 16 },
  specChip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
    backgroundColor: colors.backgroundCard,
  },
  specChipActive: { backgroundColor: colors.primary },
  specChipText: { color: colors.text, fontSize: 14 },
  specChipTextActive: { color: '#fff' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { color: colors.textSecondary, fontSize: 12, fontWeight: '700' },
  count: { color: colors.primary, fontSize: 13, fontWeight: '600' },
  doctorCard: {
    flexDirection: 'row',
    backgroundColor: colors.backgroundCard,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  avatarWrap: { position: 'relative' },
  avatarPlaceholder: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.backgroundCardAlt,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  avatarText: { color: colors.primary, fontSize: 16, fontWeight: '700' },
  statusDot: {
    position: 'absolute',
    bottom: 2,
    right: 14,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.backgroundCard,
  },
  doctorInfo: { flex: 1 },
  doctorHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
  doctorNameWrap: {},
  doctorName: { color: colors.text, fontSize: 16, fontWeight: '700', marginBottom: 2 },
  specialty: { color: colors.primary, fontSize: 13 },
  scheduleBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  scheduleBtnText: { color: '#fff', fontSize: 13, fontWeight: '700' },
  statsRow: { flexDirection: 'row', gap: 16 },
  stat: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  statText: { color: colors.text, fontSize: 13 },
});
