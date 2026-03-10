import React, { useState, useEffect, useContext } from 'react'
import { View, Text, StyleSheet, ActivityIndicator, Alert } from 'react-native'
import MapView, { Marker } from 'react-native-maps'
import * as Location from 'expo-location'
import apiClient from '../services/apiClient'
import { AuthContext } from '../context/AuthContext'
import { colors, radii } from '../theme/brand'

export function MapScreen({ navigation }) {
  const [region, setRegion] = useState(null)
  const [instructors, setInstructors] = useState([])
  const [loading, setLoading] = useState(true)
  const { user } = useContext(AuthContext)

  useEffect(() => {
    ;(async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync()
        if (status !== 'granted') {
          Alert.alert('Permissão negada', 'Precisamos de acesso à localização')
          return
        }

        const location = await Location.getCurrentPositionAsync({})
        const { latitude, longitude } = location.coords

        setRegion({
          latitude,
          longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        })

        // Fetch nearby instructors
        await fetchNearbyInstructors(longitude, latitude)
      } catch (error) {
        Alert.alert('Erro', 'Falha ao obter localização')
        console.error(error)
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  const fetchNearbyInstructors = async (longitude, latitude) => {
    try {
      const response = await apiClient.get('/instructors/nearby', {
        params: {
          longitude,
          latitude,
          maxDistance: 50000, // 50km
        },
      })
      setInstructors(response.data)
    } catch (error) {
      console.error('Error fetching instructors:', error)
      Alert.alert('Erro', 'Falha ao carregar instrutores')
    }
  }

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size='large' color={colors.purple} />
      </View>
    )
  }

  if (!region) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>
          Não foi possível obter sua localização
        </Text>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        region={region}
        onRegionChange={(r) => setRegion(r)}
      >
        {/* Current position marker */}
        <Marker
          coordinate={{
            latitude: region.latitude,
            longitude: region.longitude,
          }}
          title='Sua Localização'
          pinColor={colors.purple}
        />

        {/* Instructors markers */}
        {instructors.map((instructor) => (
          <Marker
            key={instructor._id}
            coordinate={{
              latitude: instructor.location.coordinates[1],
              longitude: instructor.location.coordinates[0],
            }}
            title={instructor.userId?.name}
            description={`R$ ${instructor.pricePerHour}/h`}
            onPress={() =>
              navigation.navigate('InstructorProfile', {
                instructorId: instructor._id,
              })
            }
          />
        ))}
      </MapView>

      <View style={styles.info}>
        <Text style={styles.infoTitle}>
          {instructors.length} Instrutores Próximos
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  map: {
    flex: 1,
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
  },
  info: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radii.lg,
    borderTopRightRadius: radii.lg,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
})
