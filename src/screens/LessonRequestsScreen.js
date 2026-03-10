import React, { useState, useEffect, useContext } from 'react'
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
  FlatList,
  TextInput,
} from 'react-native'
import apiClient from '../services/apiClient'
import { AuthContext } from '../context/AuthContext'
import { BrandLogo } from '../components/BrandLogo'
import { colors, radii } from '../theme/brand'

function Avatar({ name }) {
  const initials = (name || '?')
    .split(' ')
    .slice(0, 2)
    .map((chunk) => chunk[0])
    .join('')
    .toUpperCase()

  return (
    <View style={styles.avatarWrap}>
      <Text style={styles.avatarText}>{initials}</Text>
    </View>
  )
}

export function LessonRequestsScreen() {
  useContext(AuthContext)
  const [requests, setRequests] = useState([])
  const [search, setSearch] = useState('')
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
        `/lessons/requests/instructor/${meResponse.data.profile._id}`,
      )
      setRequests(response.data)
    } catch (error) {
      console.error('Error fetching requests:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAccept = async (requestId) => {
    try {
      await apiClient.put(`/lessons/request/${requestId}`, {
        status: 'accepted',
      })
      Alert.alert('Sucesso', 'Aula aceita!')
      fetchRequests()
    } catch (error) {
      Alert.alert('Erro', 'Falha ao aceitar solicitação')
      console.error(error)
    }
  }

  const handleReject = async (requestId) => {
    Alert.alert('Rejeitar', 'Tem certeza?', [
      { text: 'Cancelar', onPress: () => {} },
      {
        text: 'Rejeitar',
        onPress: async () => {
          try {
            await apiClient.put(`/lessons/request/${requestId}`, {
              status: 'rejected',
            })
            Alert.alert('Sucesso', 'Solicitação rejeitada')
            fetchRequests()
          } catch (error) {
            Alert.alert('Erro', 'Falha ao rejeitar')
          }
        },
      },
    ])
  }

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size='large' color={colors.purple} />
      </View>
    )
  }

  const filtered = requests.filter((request) => {
    const studentName = request.studentId?.userId?.name || ''
    return studentName.toLowerCase().includes(search.toLowerCase())
  })

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <BrandLogo compact />
        <View style={styles.profileCircle}>
          <Text style={styles.profileIcon}>◡</Text>
        </View>
      </View>

      <TextInput
        style={styles.searchInput}
        value={search}
        onChangeText={setSearch}
        placeholder='buscar por nome'
        placeholderTextColor={colors.textMuted}
      />

      <Text style={styles.title}>Solicitações</Text>

      {filtered.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Nenhuma solicitação no momento</Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <Avatar name={item.studentId?.userId?.name} />
              <View style={styles.infoColumn}>
                <Text style={styles.studentName}>
                  {item.studentId?.userId?.name}
                </Text>
                <Text style={styles.detailLine}>
                  Data:{' '}
                  {new Date(item.requestedDate).toLocaleDateString('pt-BR')}
                </Text>
                <Text style={styles.detailLine}>
                  Hora: {item.requestedTime}
                </Text>
                <Text style={styles.detailLine}>
                  Local: {item.message || 'Praça da Matriz de Aquiraz'}
                </Text>
              </View>

              {item.status === 'pending' ? (
                <View style={styles.actionsColumn}>
                  <TouchableOpacity onPress={() => handleAccept(item._id)}>
                    <Text style={styles.accept}>Aceitar</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => handleReject(item._id)}>
                    <Text style={styles.reject}>Recusar</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <Text style={styles.statusDone}>
                  {item.status === 'accepted' ? 'Aceita' : 'Rejeitada'}
                </Text>
              )}
            </View>
          )}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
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
    paddingHorizontal: 24,
    paddingTop: 26,
    paddingBottom: 20,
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
  searchInput: {
    marginHorizontal: 24,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radii.md,
    backgroundColor: colors.surface,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: colors.text,
  },
  title: {
    fontSize: 38,
    color: colors.text,
    marginTop: 28,
    marginBottom: 8,
    marginHorizontal: 24,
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
    marginTop: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 14,
  },
  avatarWrap: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: colors.avatarBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  avatarText: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 20,
  },
  infoColumn: {
    flex: 1,
  },
  studentName: {
    fontSize: 22,
    fontWeight: '500',
    color: colors.text,
    marginBottom: 2,
  },
  detailLine: {
    fontSize: 14,
    color: colors.textSoft,
    marginBottom: 1,
  },
  actionsColumn: {
    gap: 10,
    marginLeft: 8,
  },
  accept: {
    color: colors.success,
    fontWeight: '600',
  },
  reject: {
    color: colors.danger,
    fontWeight: '600',
  },
  statusDone: {
    fontSize: 12,
    color: colors.textMuted,
    marginLeft: 8,
  },
  separator: {
    height: 1,
    backgroundColor: colors.line,
    marginLeft: 24,
  },
})
