import React, { createContext, useState, useEffect } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import apiClient from '../services/apiClient'

export const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [state, dispatch] = React.useReducer(
    (prevState, action) => {
      switch (action.type) {
        case 'RESTORE_TOKEN':
          return {
            ...prevState,
            userToken: action.token,
            isLoading: false,
            user: action.user,
            role: action.role,
          }
        case 'SIGN_IN':
          return {
            ...prevState,
            isSignout: false,
            userToken: action.token,
            user: action.user,
            role: action.role,
          }
        case 'SIGN_OUT':
          return {
            ...prevState,
            isSignout: true,
            userToken: null,
            user: null,
            role: null,
          }
        case 'SIGN_UP':
          return {
            ...prevState,
            isSignout: false,
            userToken: action.token,
            user: action.user,
            role: action.role,
          }
      }
    },
    {
      isLoading: true,
      isSignout: false,
      userToken: null,
      user: null,
      role: null,
    },
  )

  useEffect(() => {
    const bootstrapAsync = async () => {
      let userToken
      try {
        const token = await AsyncStorage.getItem('userToken')
        const userRole = await AsyncStorage.getItem('userRole')
        const userData = await AsyncStorage.getItem('userData')

        if (token) {
          userToken = token
        }

        dispatch({
          type: 'RESTORE_TOKEN',
          token: userToken,
          user: userData ? JSON.parse(userData) : null,
          role: userRole,
        })
      } catch (e) {
        console.error('Failed to restore token', e)
      }
    }

    bootstrapAsync()
  }, [])

  const authContext = React.useMemo(
    () => ({
      signIn: async (credentials) => {
        try {
          const response = await apiClient.post('/auth/login', credentials)
          const { token, user } = response.data

          await AsyncStorage.setItem('userToken', token)
          await AsyncStorage.setItem('userRole', user.role)
          await AsyncStorage.setItem('userData', JSON.stringify(user))

          dispatch({ type: 'SIGN_IN', token, user, role: user.role })
          return response.data
        } catch (error) {
          throw error.response?.data || error.message
        }
      },
      signUp: async (userData) => {
        try {
          const response = await apiClient.post('/auth/register', userData)
          const { token, user } = response.data

          await AsyncStorage.setItem('userToken', token)
          await AsyncStorage.setItem('userRole', user.role)
          await AsyncStorage.setItem('userData', JSON.stringify(user))

          dispatch({ type: 'SIGN_UP', token, user, role: user.role })
          return response.data
        } catch (error) {
          throw error.response?.data || error.message
        }
      },
      signOut: async () => {
        try {
          await AsyncStorage.removeItem('userToken')
          await AsyncStorage.removeItem('userRole')
          await AsyncStorage.removeItem('userData')
          dispatch({ type: 'SIGN_OUT' })
        } catch (error) {
          throw error
        }
      },
    }),
    [],
  )

  return (
    <AuthContext.Provider value={{ ...state, ...authContext }}>
      {children}
    </AuthContext.Provider>
  )
}
