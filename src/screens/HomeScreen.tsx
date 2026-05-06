import React from 'react';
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
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors } from '../theme/colors';

type HomeStackParamList = {
  HomeMain: undefined;
  AgendamentoRapido: undefined;
};

const DAILY_AGENDA = [
  { id: '1', name: 'Sarah Jenkins', time: '09:00 - 09:30 AM', status: 'CONFIRMED', statusColor: colors.confirmed },
  { id: '2', name: 'Michael Chen', time: '10:15 - 11:00 AM', status: 'PENDING', statusColor: colors.pending },
  { id: '3', name: 'Emma Watson', time: '11:30 - 12:00 PM', status: 'IN PROGRESS', statusColor: colors.inProgress },
  { id: '4', name: 'Robert Brown', time: '08:00 - 08:30 AM', status: 'COMPLETED', statusColor: colors.completed },
];

export default function HomeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList, 'HomeMain'>>();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.logoIcon}>
              <Ionicons name="medical" size={24} color="#fff" />
            </View>
            <Text style={styles.logoText}>CliniSync</Text>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.headerBtn}>
              <Ionicons name="search" size={22} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerBtn}>
              <Ionicons name="notifications" size={22} color="#fff" />
              <View style={styles.badge} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.content}>
          <Text style={styles.date}>Monday, Oct 24</Text>
          <Text style={styles.greeting}>Hello, Dr. Smith</Text>

          <View style={styles.summaryRow}>
            <View style={[styles.summaryCard, styles.summaryTotal]}>
              <Text style={styles.summaryNumber}>12</Text>
              <Text style={styles.summaryLabel}>TOTAL</Text>
            </View>
            <View style={[styles.summaryCard, styles.summaryPending]}>
              <Text style={[styles.summaryNumber, { color: colors.warning }]}>4</Text>
              <Text style={styles.summaryLabel}>PENDING</Text>
            </View>
            <View style={[styles.summaryCard, styles.summaryDone]}>
              <Text style={[styles.summaryNumber, { color: colors.success }]}>8</Text>
              <Text style={styles.summaryLabel}>DONE</Text>
            </View>
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Daily Agenda</Text>
            <TouchableOpacity>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>

          {DAILY_AGENDA.map((item) => (
            <View key={item.id} style={styles.agendaCard}>
              <View style={styles.avatarPlaceholder}>
                <Text style={styles.avatarText}>{item.name.split(' ').map((n) => n[0]).join('')}</Text>
              </View>
              <View style={styles.agendaInfo}>
                <Text style={styles.agendaName}>{item.name}</Text>
                <View style={styles.timeRow}>
                  <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
                  <Text style={styles.agendaTime}>{item.time}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: item.statusColor }]}>
                  <Text style={styles.statusText}>{item.status}</Text>
                </View>
              </View>
              <TouchableOpacity style={styles.moreBtn}>
                <Ionicons name="ellipsis-vertical" size={20} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AgendamentoRapido')}
        activeOpacity={0.8}
      >
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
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
  logoText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  headerRight: { flexDirection: 'row', gap: 12 },
  headerBtn: { padding: 4 },
  badge: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.error,
  },
  content: { padding: 16, paddingBottom: 100 },
  date: { color: colors.textSecondary, fontSize: 14, marginBottom: 4 },
  greeting: { color: colors.text, fontSize: 24, fontWeight: '700', marginBottom: 20 },
  summaryRow: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  summaryCard: {
    flex: 1,
    backgroundColor: colors.backgroundCard,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  summaryTotal: {},
  summaryPending: {},
  summaryDone: {},
  summaryNumber: { color: colors.primary, fontSize: 24, fontWeight: '800' },
  summaryLabel: { color: colors.textSecondary, fontSize: 11, marginTop: 4, fontWeight: '600' },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: { color: colors.text, fontSize: 18, fontWeight: '700' },
  viewAll: { color: colors.primary, fontSize: 14, fontWeight: '600' },
  agendaCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundCard,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  avatarPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.backgroundCardAlt,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: { color: colors.primary, fontSize: 14, fontWeight: '700' },
  agendaInfo: { flex: 1 },
  agendaName: { color: colors.text, fontSize: 16, fontWeight: '700', marginBottom: 4 },
  timeRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  agendaTime: { color: colors.textSecondary, fontSize: 13 },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
    marginTop: 2,
  },
  statusText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  moreBtn: { padding: 8 },
  fab: {
    position: 'absolute',
    bottom: 90,
    right: 20,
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
