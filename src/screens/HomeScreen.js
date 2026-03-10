import React, { useState, useContext } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native'
import { AuthContext } from '../context/AuthContext'
import apiClient from '../services/apiClient'
import { colors, radii } from '../theme/brand'

export function HomeScreen({ navigation }) {
  const { user, signOut, role } = useContext(AuthContext)
  const [loading, setLoading] = useState(false)

  const handleLogout = async () => {
    Alert.alert('Logout', 'Tem certeza?', [
      { text: 'Cancelar', onPress: () => {} },
      {
        text: 'Sair',
        onPress: async () => {
          setLoading(true)
          try {
            await signOut()
          } catch (error) {
            Alert.alert('Erro', 'Falha ao fazer logout')
          } finally {
            setLoading(false)
          }
        },
      },
    ])
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Habilita Fácil</Text>
        <Text style={styles.subtitle}>Bem-vindo, {user?.name}!</Text>
      </View>

      <View style={styles.profileCard}>
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>{user?.name}</Text>
          <Text style={styles.profileEmail}>{user?.email}</Text>
          <View style={styles.roleBadge}>
            <Text style={styles.roleBadgeText}>
              {role === 'student' ? 'Aluno' : 'Instrutor'}
            </Text>
          </View>
        </View>
      </View>

      {role === 'student' ? (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ações</Text>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate('Map')}
          >
            <Text style={styles.menuItemEmoji}>🗺️</Text>
            <View style={styles.menuItemText}>
              <Text style={styles.menuItemTitle}>Ver Instrutores Próximos</Text>
              <Text style={styles.menuItemDesc}>
                Encontre instrutores no mapa
              </Text>
            </View>
            <Text style={styles.menuItemArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate('MyRequests')}
          >
            <Text style={styles.menuItemEmoji}>📋</Text>
            <View style={styles.menuItemText}>
              <Text style={styles.menuItemTitle}>Minhas Solicitações</Text>
              <Text style={styles.menuItemDesc}>Acompanhe suas aulas</Text>
            </View>
            <Text style={styles.menuItemArrow}>›</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ações</Text>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate('Requests')}
          >
            <Text style={styles.menuItemEmoji}>📬</Text>
            <View style={styles.menuItemText}>
              <Text style={styles.menuItemTitle}>Solicitações de Aula</Text>
              <Text style={styles.menuItemDesc}>Veja pedidos de alunos</Text>
            </View>
            <Text style={styles.menuItemArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate('Lessons')}
          >
            <Text style={styles.menuItemEmoji}>📅</Text>
            <View style={styles.menuItemText}>
              <Text style={styles.menuItemTitle}>Minhas Aulas</Text>
              <Text style={styles.menuItemDesc}>Veja aulas agendadas</Text>
            </View>
            <Text style={styles.menuItemArrow}>›</Text>
          </TouchableOpacity>
        </View>
      )}

      <TouchableOpacity
        style={[styles.button, styles.logoutButton]}
        onPress={handleLogout}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color={colors.white} />
        ) : (
          <Text style={styles.buttonText}>Sair</Text>
        )}
      </TouchableOpacity>

      <View style={styles.spacer} />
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
    paddingTop: 40,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textMuted,
  },
  profileCard: {
    backgroundColor: colors.card,
    margin: 15,
    padding: 15,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.line,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  profileInfo: {
    gap: 8,
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  profileEmail: {
    fontSize: 14,
    color: colors.textMuted,
  },
  roleBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: colors.purpleSoft,
    borderRadius: radii.lg,
    marginTop: 8,
  },
  roleBadgeText: {
    color: colors.purple,
    fontSize: 12,
    fontWeight: '600',
  },
  section: {
    paddingHorizontal: 15,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 12,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    padding: 15,
    marginBottom: 10,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.line,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  menuItemEmoji: {
    fontSize: 24,
    marginRight: 15,
  },
  menuItemText: {
    flex: 1,
  },
  menuItemTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  menuItemDesc: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 3,
  },
  menuItemArrow: {
    fontSize: 20,
    color: colors.textMuted,
  },
  button: {
    marginHorizontal: 15,
    paddingVertical: 14,
    borderRadius: radii.md,
    alignItems: 'center',
  },
  logoutButton: {
    backgroundColor: colors.danger,
  },
  buttonText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
  spacer: {
    height: 20,
  },
})
