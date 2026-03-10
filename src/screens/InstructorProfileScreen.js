import React, { useState, useEffect } from 'react'
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
} from 'react-native'
import apiClient from '../services/apiClient'
import { colors, radii } from '../theme/brand'

export function InstructorProfileScreen({ route, navigation }) {
  const { instructorId } = route.params
  const [instructor, setInstructor] = useState(null)
  const [availableSlots, setAvailableSlots] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchInstructorDetails()
  }, [])

  const fetchInstructorDetails = async () => {
    try {
      const response = await apiClient.get(`/instructors/${instructorId}`)
      setInstructor(response.data.instructor)
      setAvailableSlots(response.data.availableSlots)
    } catch (error) {
      Alert.alert('Erro', 'Falha ao carregar perfil do instrutor')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleBookLesson = () => {
    navigation.navigate('BookLesson', {
      instructorId,
      instructorName: instructor?.userId?.name,
    })
  }

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size='large' color={colors.purple} />
      </View>
    )
  }

  if (!instructor) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Instrutor não encontrado</Text>
      </View>
    )
  }

  const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab']
  const instructorName = instructor.userId?.name || 'Instrutor'
  const initials = instructorName
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

  return (
    <View style={styles.overlay}>
      <View style={styles.dialog}>
        <Text style={styles.dialogTitle}>Instrutor</Text>

        <View style={styles.avatarWrap}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>

        <Text style={styles.stars}>★ ★ ★ ★ ☆</Text>
        <Text style={styles.metaText}>
          {Math.round((instructor.totalLessons || 12) * 113)} avaliações
        </Text>
        <Text style={styles.metaText}>
          {(instructor.totalLessons || 12) * 106} CNH's aprovadas
        </Text>

        <Text style={styles.name}>{instructorName}</Text>
        <Text style={styles.infoLine}>Local: {instructor.city}</Text>
        <Text style={styles.infoLine}>
          Categoria: {instructor.licenseType?.join(' e ')}
        </Text>

        <View style={styles.slotsWrap}>
          {availableSlots.slice(0, 3).map((slot) => (
            <Text key={slot._id} style={styles.slotLine}>
              {days[slot.dayOfWeek]} {slot.startTime} - {slot.endTime}
            </Text>
          ))}
        </View>

        <View style={styles.actionsRow}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.closeAction}>Fechar</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleBookLesson}>
            <Text style={styles.bookAction}>Agendar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: colors.danger,
    textAlign: 'center',
    marginTop: 20,
  },
  dialog: {
    backgroundColor: colors.dialog,
    borderRadius: radii.xl,
    padding: 24,
  },
  dialogTitle: {
    fontSize: 38,
    color: colors.text,
    marginBottom: 16,
  },
  avatarWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.avatarBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  avatarText: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 20,
  },
  stars: {
    color: colors.yellow,
    fontSize: 20,
    letterSpacing: 1,
    marginBottom: 4,
  },
  metaText: {
    fontSize: 14,
    color: colors.black,
    marginBottom: 2,
  },
  name: {
    fontSize: 24,
    fontWeight: '500',
    color: colors.text,
    marginTop: 14,
    marginBottom: 4,
  },
  infoLine: {
    color: colors.textSoft,
    fontSize: 16,
    marginBottom: 2,
  },
  slotsWrap: {
    marginTop: 10,
    marginBottom: 16,
    gap: 2,
  },
  slotLine: {
    fontSize: 14,
    color: colors.textSoft,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 26,
  },
  closeAction: {
    color: colors.textSoft,
    fontSize: 19,
  },
  bookAction: {
    color: colors.textSoft,
    fontSize: 19,
    fontWeight: '500',
  },
})
