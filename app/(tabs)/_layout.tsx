import { Redirect, Slot } from 'expo-router'
import { View, Text } from 'react-native'


export default function _layout() {
  const isAuth = false

  if(!isAuth) return <Redirect href='/sign-in'/>
  return <Slot />
}