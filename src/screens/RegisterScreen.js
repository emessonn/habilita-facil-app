import React, { useState } from 'react'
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
import { Picker } from '@react-native-picker/picker'
import { colors, radii } from '../theme/brand'

export function RegisterScreen({ navigation }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phone, setPhone] = useState('')
  const [role, setRole] = useState('student')
  const [loading, setLoading] = useState(false)

  // Student-specific
  const [licenseType, setLicenseType] = useState('B')
  const [city, setCity] = useState('')

  // Instructor-specific
  const [yearsOfExperience, setYearsOfExperience] = useState('')
  const [pricePerHour, setPricePerHour] = useState('')
  const [vehicleBrand, setVehicleBrand] = useState('')
  const [vehicleModel, setVehicleModel] = useState('')
  const [vehiclePlate, setVehiclePlate] = useState('')

  const { signUp } = React.useContext(AuthContext)

  const handleRegister = async () => {
    if (!name || !email || !password || !phone || !city) {
      Alert.alert('Erro', 'Preencha todos os campos obrigatórios')
      return
    }

    if (
      role === 'instructor' &&
      (!yearsOfExperience ||
        !pricePerHour ||
        !vehicleBrand ||
        !vehicleModel ||
        !vehiclePlate)
    ) {
      Alert.alert('Erro', 'Preencha todos os dados do instrutor')
      return
    }

    setLoading(true)
    try {
      const userData = {
        name,
        email,
        password,
        phone,
        role,
        licenseType,
        city,
        coordinates: [-46.6333, -23.5505], // Default São Paulo
      }

      if (role === 'instructor') {
        userData.yearsOfExperience = parseInt(yearsOfExperience)
        userData.pricePerHour = parseFloat(pricePerHour)
        userData.vehicleBrand = vehicleBrand
        userData.vehicleModel = vehicleModel
        userData.vehiclePlate = vehiclePlate
      }

      await signUp(userData)
    } catch (error) {
      console.log('ERROR', error)
      Alert.alert('Erro no Cadastro', error?.message || 'Falha ao cadastrar')
    } finally {
      setLoading(false)
    }
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Criar Conta</Text>

        <View style={styles.form}>
          <View style={styles.roleSelector}>
            <TouchableOpacity
              style={[
                styles.roleButton,
                role === 'student' && styles.roleButtonActive,
              ]}
              onPress={() => setRole('student')}
            >
              <Text
                style={[
                  styles.roleButtonText,
                  role === 'student' && styles.roleButtonTextActive,
                ]}
              >
                Sou Aluno
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.roleButton,
                role === 'instructor' && styles.roleButtonActive,
              ]}
              onPress={() => setRole('instructor')}
            >
              <Text
                style={[
                  styles.roleButtonText,
                  role === 'instructor' && styles.roleButtonTextActive,
                ]}
              >
                Sou Instrutor
              </Text>
            </TouchableOpacity>
          </View>

          <TextInput
            style={styles.input}
            placeholder='Nome completo'
            value={name}
            onChangeText={setName}
            editable={!loading}
          />

          <TextInput
            style={styles.input}
            placeholder='Email'
            value={email}
            onChangeText={setEmail}
            editable={!loading}
            keyboardType='email-address'
            autoCapitalize='none'
          />

          <TextInput
            style={styles.input}
            placeholder='Telefone'
            value={phone}
            onChangeText={setPhone}
            editable={!loading}
            keyboardType='phone-pad'
          />

          <TextInput
            style={styles.input}
            placeholder='Senha'
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            editable={!loading}
          />

          <TextInput
            style={styles.input}
            placeholder='Cidade'
            value={city}
            onChangeText={setCity}
            editable={!loading}
          />

          <View style={styles.picker}>
            <Picker
              selectedValue={licenseType}
              onValueChange={setLicenseType}
              enabled={!loading}
            >
              <Picker.Item label='Categoria A' value='A' />
              <Picker.Item label='Categoria B' value='B' />
              <Picker.Item label='Categoria C' value='C' />
              <Picker.Item label='Categoria D' value='D' />
              <Picker.Item label='Categoria E' value='E' />
            </Picker>
          </View>

          {role === 'instructor' && (
            <>
              <TextInput
                style={styles.input}
                placeholder='Anos de experiência'
                value={yearsOfExperience}
                onChangeText={setYearsOfExperience}
                editable={!loading}
                keyboardType='number-pad'
              />

              <TextInput
                style={styles.input}
                placeholder='Preço por hora (R$)'
                value={pricePerHour}
                onChangeText={setPricePerHour}
                editable={!loading}
                keyboardType='decimal-pad'
              />

              <TextInput
                style={styles.input}
                placeholder='Marca do veículo'
                value={vehicleBrand}
                onChangeText={setVehicleBrand}
                editable={!loading}
              />

              <TextInput
                style={styles.input}
                placeholder='Modelo do veículo'
                value={vehicleModel}
                onChangeText={setVehicleModel}
                editable={!loading}
              />

              <TextInput
                style={styles.input}
                placeholder='Placa do veículo'
                value={vehiclePlate}
                onChangeText={setVehiclePlate}
                editable={!loading}
                autoCapitalize='characters'
              />
            </>
          )}

          <TouchableOpacity
            style={styles.button}
            onPress={handleRegister}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color={colors.white} />
            ) : (
              <Text style={styles.buttonText}>Cadastrar</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.link}>Já tem conta? Faça login</Text>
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
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 20,
    textAlign: 'center',
  },
  form: {
    gap: 12,
  },
  roleSelector: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },
  roleButton: {
    flex: 1,
    padding: 12,
    borderRadius: radii.md,
    backgroundColor: colors.surface,
    alignItems: 'center',
  },
  roleButtonActive: {
    backgroundColor: colors.yellow,
  },
  roleButtonText: {
    color: colors.text,
    fontWeight: '600',
  },
  roleButtonTextActive: {
    color: colors.black,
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
  picker: {
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radii.md,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  button: {
    backgroundColor: colors.yellow,
    padding: 14,
    borderRadius: radii.md,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: colors.black,
    fontWeight: 'bold',
    fontSize: 16,
  },
  link: {
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 10,
    fontSize: 14,
  },
})
