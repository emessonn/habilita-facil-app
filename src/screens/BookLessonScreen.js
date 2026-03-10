import React, { useState, useContext } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  TextInput,
  ScrollView,
} from 'react-native'
import DatePicker from 'react-native-date-picker'
import apiClient from '../services/apiClient'
import { AuthContext } from '../context/AuthContext'
import { colors, radii } from '../theme/brand'

export function BookLessonScreen({ route, navigation }) {
  const { instructorId, instructorName } = route.params
  const { user } = useContext(AuthContext)
  const [requestedDate, setRequestedDate] = useState(new Date())
  const [requestedTime, setRequestedTime] = useState('09:00')
  const [durationMinutes, setDurationMinutes] = useState('60')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [showDatePicker, setShowDatePicker] = useState(false)

  const handleBookLesson = async () => {
    if (!requestedDate || !requestedTime) {
      Alert.alert('Erro', 'Selecione data e horário')
      return
    }

    setLoading(true)
    try {
      await apiClient.post('/lessons/request', {
        studentId: user.id,
        instructorId,
        requestedDate: requestedDate.toISOString(),
        requestedTime,
        durationMinutes: parseInt(durationMinutes),
        message,
      })

      Alert.alert(
        'Sucesso',
        'Solicitação de aula enviada! Aguarde a resposta do instrutor',
      )
      navigation.goBack()
    } catch (error) {
      Alert.alert(
        'Erro',
        error?.response?.data?.message || 'Falha ao solicitar aula',
      )
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Solicitar Aula com</Text>
        <Text style={styles.instructorName}>{instructorName}</Text>
      </View>

      <View style={styles.form}>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Data da Aula</Text>
          <TouchableOpacity
            style={styles.input}
            onPress={() => setShowDatePicker(true)}
          >
            <Text>{requestedDate.toLocaleDateString('pt-BR')}</Text>
          </TouchableOpacity>
          {showDatePicker && (
            <DatePicker
              date={requestedDate}
              onDateChange={setRequestedDate}
              mode='date'
              minimumDate={new Date()}
            />
          )}
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Horário (HH:MM)</Text>
          <TextInput
            style={styles.input}
            placeholder='09:00'
            value={requestedTime}
            onChangeText={setRequestedTime}
            keyboardType='default'
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Duração (minutos)</Text>
          <TextInput
            style={styles.input}
            placeholder='60'
            value={durationMinutes}
            onChangeText={setDurationMinutes}
            keyboardType='number-pad'
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Mensagem (opcional)</Text>
          <TextInput
            style={[styles.input, styles.textarea]}
            placeholder='Deixe uma mensagem para o instrutor...'
            value={message}
            onChangeText={setMessage}
            multiline
            numberOfLines={4}
          />
        </View>

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleBookLesson}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={colors.white} />
          ) : (
            <Text style={styles.buttonText}>Solicitar Aula</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  header: {
    backgroundColor: colors.surface,
    padding: 20,
    gap: 5,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  title: {
    fontSize: 14,
    color: colors.textMuted,
  },
  instructorName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
  },
  form: {
    padding: 20,
    gap: 15,
  },
  formGroup: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radii.md,
    padding: 12,
    fontSize: 14,
    color: colors.text,
    backgroundColor: colors.surface,
  },
  textarea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: colors.yellow,
    padding: 14,
    borderRadius: radii.md,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: colors.black,
    fontWeight: 'bold',
    fontSize: 16,
  },
})
