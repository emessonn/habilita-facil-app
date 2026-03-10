import React, { useState, useContext } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native'
import { AuthContext } from '../context/AuthContext'
import { BrandLogo } from '../components/BrandLogo'
import { colors, radii } from '../theme/brand'

export function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn } = useContext(AuthContext)

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Erro', 'Preencha email e senha')
      return
    }

    setLoading(true)
    try {
      await signIn({ email, password })
    } catch (error) {
      Alert.alert('Erro no Login', error?.message || 'Falha ao fazer login')
    } finally {
      setLoading(false)
    }
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentWrap}
    >
      <View style={styles.content}>
        <BrandLogo />
        <Text style={styles.title}>Bem-vindo</Text>
        <Text style={styles.subtitle}>Entre na sua conta</Text>

        <View style={styles.form}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder='seu@email.com'
            placeholderTextColor={colors.textMuted}
            value={email}
            onChangeText={setEmail}
            editable={!loading}
            keyboardType='email-address'
            autoCapitalize='none'
          />

          <Text style={styles.label}>Senha</Text>
          <TextInput
            style={styles.input}
            placeholder='Senha'
            placeholderTextColor={colors.textMuted}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            editable={!loading}
          />

          <TouchableOpacity>
            <Text style={styles.forgot}>Esqueceu a senha?</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color={colors.white} />
            ) : (
              <Text style={styles.buttonText}>Entrar</Text>
            )}
          </TouchableOpacity>

          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerLabel}>ou continue com</Text>
            <View style={styles.dividerLine} />
          </View>

          <TouchableOpacity style={styles.socialButton}>
            <Text style={styles.socialButtonText}>Continuar com Google</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.appleButton}>
            <Text style={styles.appleButtonText}>Continuar com Apple</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text style={styles.link}>Não tem uma conta? Cadastre-se</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  contentWrap: {
    minHeight: '100%',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 44,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 10,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 30,
    color: colors.textMuted,
    marginBottom: 34,
  },
  form: {
    gap: 12,
  },
  label: {
    fontSize: 19,
    color: colors.text,
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radii.md,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 26,
    color: colors.text,
    backgroundColor: colors.surface,
  },
  forgot: {
    color: colors.textSoft,
    textAlign: 'right',
    fontSize: 17,
    fontWeight: '500',
    marginTop: 4,
    marginBottom: 8,
  },
  button: {
    backgroundColor: colors.yellow,
    padding: 17,
    borderRadius: radii.md,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: colors.black,
    fontWeight: '500',
    fontSize: 26,
  },
  dividerRow: {
    marginTop: 12,
    marginBottom: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.line,
  },
  dividerLabel: {
    fontSize: 13,
    color: colors.textMuted,
  },
  socialButton: {
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    paddingVertical: 13,
    alignItems: 'center',
  },
  socialButtonText: {
    fontSize: 16,
    color: colors.textSoft,
  },
  appleButton: {
    backgroundColor: colors.blackPure,
    borderRadius: radii.md,
    paddingVertical: 13,
    alignItems: 'center',
  },
  appleButtonText: {
    fontSize: 16,
    color: colors.white,
  },
  link: {
    color: colors.textSoft,
    textAlign: 'center',
    marginTop: 14,
    fontSize: 15,
  },
})
