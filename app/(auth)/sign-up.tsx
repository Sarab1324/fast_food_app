import { router } from 'expo-router'
import { View, Text, Button } from 'react-native'


const signUp = () => {
  return (
    <View>
      <Text>sign-out</Text>
      <Button title='Sign in' onPress={() => router.push('/sign-in')} />
    </View>
  )
}

export default signUp