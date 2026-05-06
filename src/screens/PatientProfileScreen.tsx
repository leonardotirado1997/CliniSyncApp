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
import { colors } from '../theme/colors';

const TIMELINE = [
  {
    id: '1',
    date: '12 Out 2023',
    title: 'Consulta de Rotina',
    desc: 'Check-up semestral realizado com o Dr. Marcos Silva. Paciente apresenta excelentes níveis de saúde.',
  },
  {
    id: '2',
    date: '28 Set 2023',
    title: 'Exames Laboratoriais',
    desc: 'Coleta de sangue para hemograma completo e perfil lipídico. Resultados integrados ao sistema.',
  },
  {
    id: '3',
    date: '15 Ago 2023',
    title: 'Prescrição de Medicamento',
    desc: 'Início do tratamento com Vitamina D (2000 UI) para correção de leve deficiência sazonal.',
  },
];

const INFO_ITEMS: { icon: 'document-text' | 'call' | 'location'; label: string; value: string }[] = [
  { icon: 'document-text', label: 'CPF', value: '123.456.789-00' },
  { icon: 'call', label: 'TELEFONE', value: '+55 (11) 98877-6655' },
  { icon: 'location', label: 'ENDEREÇO', value: 'Av. Paulista, 1000 - São Paulo, SP' },
];

export default function PatientProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>CliniSync</Text>
        <TouchableOpacity>
          <Ionicons name="ellipsis-vertical" size={22} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.patientCard}>
            <View style={styles.avatarWrap}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>CO</Text>
              </View>
              <View style={styles.statusDot} />
            </View>
            <Text style={styles.patientName}>Clara Oliveira</Text>
            <Text style={styles.patientId}>ID: #882910-X</Text>
            <TouchableOpacity style={styles.activeBadge}>
              <Text style={styles.activeBadgeText}>PACIENTE ATIVO</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionTitleRow}>
              <Ionicons name="person-outline" size={18} color={colors.text} />
              <Text style={styles.sectionTitle}>Informações Pessoais</Text>
            </View>
            {INFO_ITEMS.map((item) => (
              <View key={item.label} style={styles.infoRow}>
                <Ionicons name={item.icon} size={20} color={colors.textSecondary} style={styles.infoIcon} />
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>{item.label}</Text>
                  <Text style={styles.infoValue}>{item.value}</Text>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.section}>
            <View style={styles.sectionTitleRow}>
              <Ionicons name="time-outline" size={18} color={colors.text} />
              <Text style={styles.sectionTitle}>Linha do Tempo</Text>
            </View>
            {TIMELINE.map((item, index) => (
              <View key={item.id} style={styles.timelineItem}>
                <View style={styles.timelineLeft}>
                  <View style={styles.timelineDot} />
                  {index < TIMELINE.length - 1 && <View style={styles.timelineLine} />}
                </View>
                <View style={styles.timelineContent}>
                  <Text style={styles.timelineDate}>{item.date}</Text>
                  <Text style={styles.timelineTitle}>{item.title}</Text>
                  <Text style={styles.timelineDesc}>{item.desc}</Text>
                </View>
              </View>
            ))}
          </View>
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
    backgroundColor: colors.background,
    paddingHorizontal: 16,
    paddingVertical: 14,
    paddingTop: Platform.OS === 'ios' ? 14 : 44,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backBtn: { padding: 4 },
  headerTitle: { color: colors.text, fontSize: 18, fontWeight: '700' },
  scroll: { flex: 1 },
  content: { padding: 16, paddingBottom: 90 },
  patientCard: {
    backgroundColor: colors.backgroundCard,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarWrap: { position: 'relative', marginBottom: 12 },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.backgroundCardAlt,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: { color: colors.primary, fontSize: 24, fontWeight: '700' },
  statusDot: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.statusOnline,
    borderWidth: 3,
    borderColor: colors.backgroundCard,
  },
  patientName: { color: colors.text, fontSize: 22, fontWeight: '700', marginBottom: 4 },
  patientId: { color: colors.textSecondary, fontSize: 14, marginBottom: 12 },
  activeBadge: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  activeBadgeText: { color: '#fff', fontSize: 13, fontWeight: '700' },
  section: { marginBottom: 24 },
  sectionTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  sectionTitle: { color: colors.text, fontSize: 16, fontWeight: '700' },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundCard,
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
  },
  infoIcon: { marginRight: 12 },
  infoContent: { flex: 1 },
  infoLabel: { color: colors.textSecondary, fontSize: 12, marginBottom: 2 },
  infoValue: { color: colors.text, fontSize: 15, fontWeight: '600' },
  timelineItem: { flexDirection: 'row', marginBottom: 4 },
  timelineLeft: { alignItems: 'center', width: 24, marginRight: 12 },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.primary,
  },
  timelineLine: {
    flex: 1,
    width: 2,
    backgroundColor: colors.border,
    minHeight: 40,
    marginTop: 4,
  },
  timelineContent: { flex: 1, paddingBottom: 20 },
  timelineDate: { color: colors.text, fontSize: 13, fontWeight: '600', marginBottom: 2 },
  timelineTitle: { color: colors.text, fontSize: 15, fontWeight: '700', marginBottom: 4 },
  timelineDesc: { color: colors.textSecondary, fontSize: 13, lineHeight: 20 },
});
