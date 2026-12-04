import { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { colors } from '../theme/colors';
import { reasonsFor } from '../constants/reasons';

// Props: visible, task, onClose, onConfirm(taskId, reason, note)
export default function ReasonModal({ visible, task, onClose, onConfirm }) {
  const [reason, setReason] = useState(null);
  const [note, setNote] = useState('');

  // "Outro motivo" pede que a pessoa escreva qual foi; os demais aceitam um comentário opcional.
  const isOther = reason === 'OTHER';
  const canSave = !!reason && (!isOther || note.trim().length > 0);

  // Sempre começa sem motivo escolhido: o app nunca presume o motivo.
  useEffect(() => {
    if (visible) {
      setReason(null);
      setNote('');
    }
  }, [visible]);

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={styles.backdrop}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView style={styles.sheet} contentContainerStyle={styles.sheetContent}>
          <Text style={styles.title}>Não realizei. O que aconteceu?</Text>
          {task && (
            <Text style={styles.task}>
              {task.title} · {task.scheduledTime}
            </Text>
          )}

          <View style={styles.options} accessibilityRole="radiogroup">
            {reasonsFor(task?.type).map((item) => {
              const selected = item.code === reason;
              return (
                <View key={item.code} style={styles.optionGroup}>
                  <Pressable
                    onPress={() => setReason(item.code)}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: selected }}
                    style={[styles.option, selected && styles.optionSelected]}
                  >
                    <View style={[styles.radio, selected && styles.radioSelected]}>
                      {selected && <View style={styles.radioDot} />}
                    </View>
                    <Text style={styles.optionText}>{item.label}</Text>
                  </Pressable>

                  {selected && item.code === 'OTHER' && (
                    <View style={styles.otherBox}>
                      <Text style={styles.label}>Qual foi o motivo?</Text>
                      <TextInput
                        value={note}
                        onChangeText={setNote}
                        placeholder="Escreva com suas palavras."
                        placeholderTextColor={colors.muted}
                        multiline
                        autoFocus
                        maxLength={200}
                        accessibilityLabel="Qual foi o motivo? Campo obrigatório"
                        style={styles.input}
                      />
                      {note.trim().length === 0 && (
                        <Text style={styles.hint}>Escreva o motivo para poder salvar.</Text>
                      )}
                    </View>
                  )}
                </View>
              );
            })}
          </View>

          {!isOther && (
            <>
              <Text style={styles.label}>Comentário (opcional)</Text>
              <TextInput
                value={note}
                onChangeText={setNote}
                placeholder="Se quiser, conte o que aconteceu."
                placeholderTextColor={colors.muted}
                multiline
                maxLength={200}
                accessibilityLabel="Comentário opcional"
                style={styles.input}
              />
            </>
          )}

          <Text style={styles.notice}>
            Este registro é uma declaração sua. Não é uma avaliação médica.
          </Text>

          <View style={styles.actions}>
            <Pressable onPress={onClose} accessibilityRole="button" style={[styles.button, styles.cancel]}>
              <Text style={styles.cancelText}>Cancelar</Text>
            </Pressable>
            <Pressable
              onPress={() => canSave && onConfirm(task.id, reason, note.trim() || null)}
              disabled={!canSave}
              accessibilityRole="button"
              accessibilityState={{ disabled: !canSave }}
              style={[styles.button, styles.save, !canSave && styles.saveDisabled]}
            >
              <Text style={styles.saveText}>Salvar registro</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(6, 75, 56, 0.35)',
  },
  sheet: {
    flexGrow: 0,
    maxHeight: '92%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: colors.surface,
  },
  sheetContent: { gap: 12, padding: 20, paddingBottom: 28 },
  label: { fontSize: 13, fontWeight: '600', color: colors.text },
  optionGroup: { gap: 8 },
  otherBox: { gap: 6, paddingLeft: 12, borderLeftWidth: 3, borderLeftColor: colors.lime },
  hint: { fontSize: 12, color: colors.muted },
  input: {
    minHeight: 72,
    padding: 12,
    borderWidth: 1.5,
    borderRadius: 12,
    borderColor: colors.lineStrong,
    fontSize: 14,
    color: colors.text,
    textAlignVertical: 'top',
    backgroundColor: colors.background,
  },
  title: { fontSize: 18, fontWeight: '700', color: colors.text },
  task: { fontSize: 12.5, color: colors.muted },
  options: { gap: 8 },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 48,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    borderRadius: 14,
    borderColor: colors.lineStrong,
  },
  optionSelected: { borderColor: colors.text, backgroundColor: colors.mint },
  radio: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderRadius: 10,
    borderColor: colors.muted,
  },
  radioSelected: { borderColor: colors.text },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.text },
  optionText: { flex: 1, fontSize: 14, color: colors.text },
  notice: { fontSize: 11.5, lineHeight: 16, color: colors.muted },
  actions: { flexDirection: 'row', gap: 10 },
  button: {
    flex: 1,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
  },
  cancel: { borderWidth: 1.5, borderColor: colors.text, backgroundColor: colors.surface },
  cancelText: { fontSize: 14, fontWeight: '600', color: colors.text },
  save: { backgroundColor: colors.lime },
  saveDisabled: { opacity: 0.45 },
  saveText: { fontSize: 14, fontWeight: '700', color: colors.text },
});
