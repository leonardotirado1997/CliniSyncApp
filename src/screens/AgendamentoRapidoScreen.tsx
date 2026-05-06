import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../theme/colors';

const WEEK_DAYS = [
  { label: 'SEG 14', day: 14 },
  { label: 'TER 15', day: 15 },
  { label: 'QUA 16', day: 16 },
  { label: 'QUI 17', day: 17 },
  { label: 'SEX 18', day: 18 },
  { label: 'SAB 19', day: 19 },
  { label: 'DOM 20', day: 20 },
];

const TIME_SLOTS = ['08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00'];

export default function AgendamentoRapidoScreen() {
  const navigation = useNavigation();
  const [cpf, setCpf] = useState('');
  const [patientFound] = useState(true);
  const [selectedDay, setSelectedDay] = useState(16);
  const [selectedTime, setSelectedTime] = useState('09:00');
  const [observations, setObservations] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.logoIcon}>
              <Ionicons name="calendar" size={22} color="#fff" />
            </View>
            <View>
              <Text style={styles.logoText}>CliniSync</Text>
              <Text style={styles.subtitle}>Agendamento Rápido</Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeBtn}>
            <Ionicons name="close" size={28} color="#fff" />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          <View style={styles.content}>
            <View style={styles.section}>
              <View style={styles.sectionTitleRow}>
                <Ionicons name="people" size={18} color={colors.primary} />
                <Text style={styles.sectionTitle}>IDENTIFICAÇÃO DO PACIENTE</Text>
              </View>
              <View style={styles.searchRow}>
                <View style={styles.inputWrap}>
                  <Ionicons name="finger-print" size={20} color={colors.textSecondary} />
                  <TextInput
                    style={styles.input}
                    placeholder="000.000.000-00"
                    placeholderTextColor={colors.textMuted}
                    value={cpf}
                    onChangeText={setCpf}
                    keyboardType="numeric"
                  />
                </View>
                <TouchableOpacity style={styles.buscarBtn}>
                  <Text style={styles.buscarText}>Buscar</Text>
                </TouchableOpacity>
              </View>
              {patientFound && (
                <View style={styles.patientCard}>
                  <View style={styles.patientAvatar}>
                    <Ionicons name="person" size={32} color={colors.textSecondary} />
                  </View>
                  <View style={styles.patientInfo}>
                    <View style={styles.patientNameRow}>
                      <Text style={styles.patientName}>Ricardo Oliveira de Souza</Text>
                      <View style={styles.checkCircle}>
                        <Ionicons name="checkmark" size={16} color="#fff" />
                      </View>
                    </View>
                    <Text style={styles.lastVisit}>Última consulta: 12/05/2023</Text>
                  </View>
                </View>
              )}
            </View>

            <View style={styles.section}>
              <View style={styles.sectionTitleRow}>
                <Ionicons name="calendar" size={18} color={colors.primary} />
                <Text style={styles.sectionTitle}>DATA & HORÁRIO</Text>
              </View>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.daysRow}>
                {WEEK_DAYS.map((d) => (
                  <TouchableOpacity
                    key={d.day}
                    style={[styles.dayChip, selectedDay === d.day && styles.dayChipActive]}
                    onPress={() => setSelectedDay(d.day)}
                  >
                    <Text style={[styles.dayChipText, selectedDay === d.day && styles.dayChipTextActive]}>
                      {d.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
              <View style={styles.timeGrid}>
                {TIME_SLOTS.map((t) => (
                  <TouchableOpacity
                    key={t}
                    style={[styles.timeChip, selectedTime === t && styles.timeChipActive]}
                    onPress={() => setSelectedTime(t)}
                  >
                    <Text style={[styles.timeChipText, selectedTime === t && styles.timeChipTextActive]}>
                      {t}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.section}>
              <View style={styles.sectionTitleRow}>
                <Ionicons name="list" size={18} color={colors.primary} />
                <Text style={styles.sectionTitle}>OBSERVAÇÕES</Text>
              </View>
              <TextInput
                style={styles.textArea}
                placeholder="Motivo da consulta, sintomas relatados ou observações importantes..."
                placeholderTextColor={colors.textMuted}
                value={observations}
                onChangeText={setObservations}
                multiline
                numberOfLines={4}
              />
            </View>

            <View style={styles.confirmCard}>
              <View style={styles.confirmTitleRow}>
                <View style={styles.infoIcon}>
                  <Ionicons name="information-circle" size={20} color="#fff" />
                </View>
                <Text style={styles.confirmTitle}>CONFIRMAÇÃO DE VAGA</Text>
              </View>
              <Text style={styles.doctorName}>Dr. Carlos Mendes - Cardiologia</Text>
              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalValue}>R$ 250,00</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.confirmBtn} activeOpacity={0.8}>
              <Text style={styles.confirmBtnText}>Confirmar Agendamento</Text>
              <Ionicons name="checkmark-circle" size={24} color="#fff" />
            </TouchableOpacity>

            <Text style={styles.footerNote}>
              Ao confirmar, o paciente receberá uma notificação via WhatsApp.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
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
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  logoIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  logoText: { color: colors.text, fontSize: 18, fontWeight: '700' },
  subtitle: { color: colors.textSecondary, fontSize: 13, marginTop: 2 },
  closeBtn: { padding: 4 },
  scroll: { flex: 1 },
  content: { padding: 16, paddingBottom: 40 },
  section: {
    backgroundColor: colors.backgroundCard,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  sectionTitle: { color: colors.primary, fontSize: 12, fontWeight: '700' },
  searchRow: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  inputWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundCardAlt,
    borderRadius: 10,
    paddingHorizontal: 14,
    gap: 10,
  },
  input: { flex: 1, color: colors.text, fontSize: 15, paddingVertical: 12 },
  buscarBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    justifyContent: 'center',
    borderRadius: 10,
  },
  buscarText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  patientCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundCardAlt,
    borderRadius: 10,
    padding: 12,
  },
  patientAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  patientInfo: { flex: 1 },
  patientNameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  patientName: { color: colors.text, fontSize: 16, fontWeight: '700' },
  checkCircle: { width: 24, height: 24, borderRadius: 12, backgroundColor: colors.success, justifyContent: 'center', alignItems: 'center' },
  lastVisit: { color: colors.textSecondary, fontSize: 13, marginTop: 4 },
  daysRow: { marginBottom: 14 },
  dayChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    marginRight: 8,
    backgroundColor: colors.backgroundCardAlt,
  },
  dayChipActive: { backgroundColor: colors.primary },
  dayChipText: { color: colors.textSecondary, fontSize: 13, fontWeight: '600' },
  dayChipTextActive: { color: '#fff' },
  timeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  timeChip: {
    width: '30%',
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: colors.backgroundCardAlt,
    alignItems: 'center',
  },
  timeChipActive: { backgroundColor: colors.primary },
  timeChipText: { color: colors.text, fontSize: 14, fontWeight: '600' },
  timeChipTextActive: { color: '#fff' },
  textArea: {
    backgroundColor: colors.backgroundCardAlt,
    borderRadius: 10,
    padding: 14,
    color: colors.text,
    fontSize: 14,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  confirmCard: {
    backgroundColor: colors.backgroundCardAlt,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  confirmTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  infoIcon: { width: 24, height: 24, borderRadius: 12, backgroundColor: colors.primary, justifyContent: 'center', alignItems: 'center' },
  confirmTitle: { color: colors.primary, fontSize: 12, fontWeight: '700' },
  doctorName: { color: colors.text, fontSize: 16, fontWeight: '700', marginBottom: 8 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalLabel: { color: colors.textSecondary, fontSize: 14 },
  totalValue: { color: colors.primary, fontSize: 18, fontWeight: '700' },
  confirmBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  confirmBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  footerNote: { color: colors.textSecondary, fontSize: 12, textAlign: 'center' },
});
