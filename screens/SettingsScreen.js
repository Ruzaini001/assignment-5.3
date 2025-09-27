import { View, Text } from 'react-native';

function SettingsScreen({ route }) {
  const { name, email } = route.params || {};

  return (
    <View>
      <Text>Settings Screen</Text>
      <Text>Name: {name || "Guest User"}</Text>
      <Text>Email: {email || "guest@example.com"}</Text>
    </View>
  );
}

export default SettingsScreen;