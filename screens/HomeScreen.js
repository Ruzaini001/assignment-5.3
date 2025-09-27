import { View, Text, Button } from 'react-native';

function HomeScreen({ navigation }) {
  return (
    <View>
      <Text>Hello, Ruzaini!</Text>
      <Button
        title="Go to Settings"
        onPress={() =>
          navigation.navigate("Settings", {
            name: "Ruzaini",
            email: "ruzaini@example.com"
          })
        }
      />
    </View>
  );
}

export default HomeScreen;