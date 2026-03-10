import React, { useState, useEffect, useContext } from 'react'
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Alert,
  FlatList,
} from 'react-native'
import apiClient from '../services/apiClient'
import { AuthContext } from '../context/AuthContext'
import { colors, radii } from '../theme/brand'

export function MyRequestsScreen() {
  const { user } = useContext(AuthContext)
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchRequests()
    const interval = setInterval(fetchRequests, 5000) // Refresh every 5 seconds
    return () => clearInterval(interval)
  }, [])

  const fetchRequests = async () => {
    try {
      const meResponse = await apiClient.get('/auth/me')
      const response = await apiClient.get(
        `/lessons/requests/student/${meResponse.data.profile._id}`,
      )
      setRequests(response.data)
    } catch (error) {
      console.error('Error fetching requests:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return colors.yellow
      case 'accepted':
        return colors.success
      case 'rejected':
        return colors.danger
      case 'completed':
        return colors.purple
      default:
        return colors.textMuted
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'pending':
        return 'Pendente'
      case 'accepted':
        return 'Aceita'
      case 'rejected':
        return 'Rejeitada'
      case 'completed':
        return 'Concluída'
      default:
        return status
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
      <View style={styles.header}>
        <Text style={styles.title}>Minhas Solicitações</Text>
        <Text style={styles.count}>{requests.length} solicitação(ões)</Text>
      </View>

      {requests.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            Você não fez nenhuma solicitação ainda
          </Text>
        </View>
      ) : (
        <FlatList
          data={requests}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <View
              style={[
                styles.card,
                { borderLeftColor: getStatusColor(item.status) },
              ]}
            >
              <View style={styles.header2}>
                <Text style={styles.instructorName}>
                  {item.instructorId?.userId?.name}
                </Text>
                <View
                  style={[
                    styles.statusBadge,
                    { backgroundColor: getStatusColor(item.status) },
                  ]}
                >
                  <Text style={styles.statusText}>
                    {getStatusText(item.status)}
                  </Text>
                </View>
              </View>

              <View style={styles.details}>
                <Text style={styles.detailText}>
                  📅 {new Date(item.requestedDate).toLocaleDateString('pt-BR')}
                </Text>
                <Text style={styles.detailText}>⏰ {item.requestedTime}</Text>
                <Text style={styles.detailText}>
                  ⏱️ {item.durationMinutes} minutos
                </Text>
                <Text style={styles.detailText}>
                  💰 R${' '}
                  {Math.round(
                    item.instructorId?.pricePerHour *
                      (item.durationMinutes / 60),
                  )}
                </Text>
              </View>

              {item.message && (
                <View style={styles.messageContainer}>
                  <Text style={styles.messageLabel}>Sua mensagem:</Text>
                  <Text style={styles.messageText}>{item.message}</Text>
                </View>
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
  header: {
    backgroundColor: colors.surface,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  count: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.purple,
    backgroundColor: colors.purpleSoft,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radii.lg,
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
    padding: 10,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 15,
    marginBottom: 10,
    borderLeftWidth: 4,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  header2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  instructorName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.white,
  },
  details: {
    gap: 5,
    marginBottom: 12,
    padding: 10,
    backgroundColor: colors.surface,
    borderRadius: 8,
  },
  detailText: {
    fontSize: 13,
    color: colors.textSoft,
  },
  messageContainer: {
    padding: 10,
    backgroundColor: colors.successSoft,
    borderRadius: 8,
  },
  messageLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.success,
    marginBottom: 4,
  },
  messageText: {
    fontSize: 13,
    color: colors.success,
  },
})
