import React, { useContext } from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { ActivityIndicator, View } from 'react-native'
import { AuthContext } from '../context/AuthContext'
import { colors } from '../theme/brand'

// Screens
import { LoginScreen } from '../screens/LoginScreen'
import { RegisterScreen } from '../screens/RegisterScreen'
import { HomeScreen } from '../screens/HomeScreen'
import { MapScreen } from '../screens/MapScreen'
import { InstructorProfileScreen } from '../screens/InstructorProfileScreen'
import { BookLessonScreen } from '../screens/BookLessonScreen'
import { LessonRequestsScreen } from '../screens/LessonRequestsScreen'
import {
  MyLessonsScreen,
  InstructorLessonsScreen,
} from '../screens/LessonsScreen'
import { MyRequestsScreen } from '../screens/MyRequestsScreen'

const Stack = createNativeStackNavigator()
const Tab = createBottomTabNavigator()

function AuthNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: colors.bg },
      }}
    >
      <Stack.Screen name='Login' component={LoginScreen} />
      <Stack.Screen name='Register' component={RegisterScreen} />
    </Stack.Navigator>
  )
}

function StudentNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.purple,
        tabBarInactiveTintColor: colors.tabMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.line,
        },
        headerShown: true,
        headerTitleAlign: 'center',
      }}
    >
      <Tab.Screen
        name='Home'
        component={StudentHomeStack}
        options={{
          tabBarLabel: 'Início',
          title: 'habilita fácil',
        }}
      />
      <Tab.Screen
        name='MapTab'
        component={StudentMapStack}
        options={{
          tabBarLabel: 'Instrutores',
          title: 'Instrutores Próximos',
        }}
      />
      <Tab.Screen
        name='RequestsTab'
        component={StudentRequestsStack}
        options={{
          tabBarLabel: 'Minhas Aulas',
          title: 'Minhas Aulas',
        }}
      />
    </Tab.Navigator>
  )
}

function StudentHomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerTitleAlign: 'center',
      }}
    >
      <Stack.Screen
        name='HomeScreen'
        component={HomeScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  )
}

function StudentMapStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerTitleAlign: 'center',
      }}
    >
      <Stack.Screen
        name='Map'
        component={MapScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name='InstructorProfile'
        component={InstructorProfileScreen}
        options={{ title: 'Perfil do Instrutor' }}
      />
      <Stack.Screen
        name='BookLesson'
        component={BookLessonScreen}
        options={{ title: 'Solicitar Aula' }}
      />
    </Stack.Navigator>
  )
}

function StudentRequestsStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerTitleAlign: 'center',
      }}
    >
      <Stack.Screen
        name='MyRequests'
        component={MyRequestsScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  )
}

function InstructorNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.purple,
        tabBarInactiveTintColor: colors.tabMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.line,
        },
        headerShown: true,
        headerTitleAlign: 'center',
      }}
    >
      <Tab.Screen
        name='Home'
        component={InstructorHomeStack}
        options={{
          tabBarLabel: 'Início',
          title: 'habilita fácil',
        }}
      />
      <Tab.Screen
        name='RequestsTab'
        component={InstructorRequestsStack}
        options={{
          tabBarLabel: 'Solicitações',
          title: 'Solicitações de Aula',
        }}
      />
      <Tab.Screen
        name='LessonsTab'
        component={InstructorLessonsStack}
        options={{
          tabBarLabel: 'Aulas',
          title: 'Minhas Aulas',
        }}
      />
    </Tab.Navigator>
  )
}

function InstructorHomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerTitleAlign: 'center',
      }}
    >
      <Stack.Screen
        name='HomeScreen'
        component={HomeScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  )
}

function InstructorRequestsStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerTitleAlign: 'center',
      }}
    >
      <Stack.Screen
        name='Requests'
        component={LessonRequestsScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  )
}

function InstructorLessonsStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerTitleAlign: 'center',
      }}
    >
      <Stack.Screen
        name='Lessons'
        component={InstructorLessonsScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  )
}

export function RootNavigator() {
  const { isLoading, userToken, role } = useContext(AuthContext)

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size='large' color={colors.purple} />
      </View>
    )
  }

  return (
    <NavigationContainer>
      {userToken == null ? (
        <AuthNavigator />
      ) : role === 'student' ? (
        <StudentNavigator />
      ) : (
        <InstructorNavigator />
      )}
    </NavigationContainer>
  )
}
