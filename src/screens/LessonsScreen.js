import React, { useState, useEffect, useContext } from 'react'
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Alert,
  FlatList,
  TouchableOpacity,
} from 'react-native'
import apiClient from '../services/apiClient'
import { AuthContext } from '../context/AuthContext'
import { BrandLogo } from '../components/BrandLogo'
import { colors, radii } from '../theme/brand'

export function MyLessonsScreen() {
  useContext(AuthContext)
  const [lessons, setLessons] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchLessons()
  }, [])

  const fetchLessons = async () => {
    try {
      const meResponse = await apiClient.get('/auth/me')
      const response = await apiClient.get('/lessons/', {
        params: { studentId: meResponse.data.profile._id },
      })
      setLessons(
        response.data.sort(
          (a, b) => new Date(a.scheduledDate) - new Date(b.scheduledDate),
        ),
      )
    } catch (error) {
      console.error('Error fetching lessons:', error)
      Alert.alert('Erro', 'Falha ao carregar aulas')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size='large' color={colors.purple} />
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerTop}>
        <BrandLogo compact />
      </View>

      <Text style={styles.title}>Minhas Aulas</Text>

      {lessons.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Nenhuma aula agendada</Text>
        </View>
      ) : (
        <FlatList
          data={lessons}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <View style={styles.lessonCard}>
              <View style={styles.cardHeader}>
                <Text style={styles.instructorName}>
                  {item.instructorId?.userId?.name}
                </Text>
                <View
                  style={[
                    styles.statusBadge,
                    item.status === 'scheduled' && styles.statusScheduled,
                    item.status === 'completed' && styles.statusCompleted,
                  ]}
                >
                  <Text style={styles.statusBadgeText}>
                    {item.status === 'scheduled' ? 'Agendada' : 'Concluída'}
                  </Text>
                </View>
              </View>

              <View style={styles.details}>
                <Text style={styles.detailText}>
                  Data:{' '}
                  {new Date(item.scheduledDate).toLocaleDateString('pt-BR')}
                </Text>
                <Text style={styles.detailText}>
                  Hora: {item.scheduledTime}
                </Text>
                <Text style={styles.detailText}>
                  Duração: {item.durationMinutes} minutos
                </Text>
                <Text style={styles.detailText}>
                  💰 R${' '}
                  {item.instructorId?.pricePerHour *
                    (item.durationMinutes / 60)}
                </Text>
              </View>
            </View>
          )}
          scrollEnabled
          style={styles.list}
        />
      )}
    </View>
  )
}

export function InstructorLessonsScreen() {
  useContext(AuthContext)
  const [lessons, setLessons] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchLessons()
  }, [])

  const fetchLessons = async () => {
    try {
      const meResponse = await apiClient.get('/auth/me')
      const response = await apiClient.get('/lessons/', {
        params: { instructorId: meResponse.data.profile._id },
      })
      setLessons(
        response.data.sort(
          (a, b) => new Date(a.scheduledDate) - new Date(b.scheduledDate),
        ),
      )
    } catch (error) {
      console.error('Error fetching lessons:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size='large' color={colors.purple} />
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerTop}>
        <BrandLogo compact />
        <View style={styles.profileCircle}>
          <Text style={styles.profileIcon}>◡</Text>
        </View>
      </View>

      <Text style={styles.title}>Lista de alunos</Text>

      {lessons.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Nenhuma aula agendada</Text>
        </View>
      ) : (
        <FlatList
          data={lessons}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <View style={styles.lessonCardAction}>
              <Text style={styles.studentAvatar}>👤</Text>
              <Text style={styles.instructorName}>
                {item.studentId?.userId?.name}
              </Text>

              <View style={styles.details}>
                <Text style={styles.detailText}>
                  Data:{' '}
                  {new Date(item.scheduledDate).toLocaleDateString('pt-BR')}
                </Text>
                <Text style={styles.detailText}>
                  Hora: {item.scheduledTime}
                </Text>
                <Text style={styles.detailText}>
                  Local: Praça da Matriz de Aquiraz
                </Text>
              </View>

              {item.status === 'scheduled' && (
                <>
                  <TouchableOpacity style={styles.primaryCta}>
                    <Text style={styles.primaryCtaText}>Iniciar aula</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.secondaryCta}>
                    <Text style={styles.secondaryCtaText}>O aluno faltou</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          )}
          scrollEnabled
          style={styles.list}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTop: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  profileCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.purpleSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileIcon: {
    fontSize: 22,
    color: colors.purple,
    lineHeight: 22,
  },
  title: {
    fontSize: 34,
    color: colors.text,
    paddingHorizontal: 24,
    marginBottom: 8,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  studentAvatar: {
    fontSize: 46,
    marginBottom: 8,
  },
  instructorName: {
    fontSize: 18,
    fontWeight: '500',
    color: colors.text,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  statusScheduled: {
    backgroundColor: colors.infoSoft,
  },
  statusCompleted: {
    backgroundColor: colors.successSoft,
  },
  statusBadgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: colors.textMuted,
  },
  list: {
    paddingHorizontal: 24,
  },
  lessonCard: {
    backgroundColor: colors.card,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 16,
    marginBottom: 12,
  },
  lessonCardAction: {
    backgroundColor: colors.card,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 16,
    marginBottom: 12,
  },
  details: {
    gap: 5,
    paddingVertical: 6,
    borderRadius: 8,
  },
  detailText: {
    fontSize: 14,
    color: colors.textSoft,
  },
  primaryCta: {
    marginTop: 14,
    backgroundColor: colors.yellow,
    borderRadius: radii.md,
    alignItems: 'center',
    paddingVertical: 13,
  },
  primaryCtaText: {
    color: colors.black,
    fontSize: 17,
    fontWeight: '500',
  },
  secondaryCta: {
    marginTop: 10,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radii.md,
    alignItems: 'center',
    paddingVertical: 12,
    backgroundColor: colors.surface,
  },
  secondaryCtaText: {
    color: colors.textSoft,
    fontSize: 17,
  },
})
