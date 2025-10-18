import * as React from 'react';
import { 
  View, 
  StyleSheet, 
  KeyboardAvoidingView, 
  Platform, 
  ScrollView 
} from 'react-native';
import { 
  Provider as PaperProvider, 
  TextInput, 
  Button, 
  Text, 
  Card 
} from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

// 🧩 Screen 1 — Form Input
function FormScreen({ navigation }) {
  const [nama, setNama] = React.useState('');

  const handleSubmit = () => {
    if (nama.trim()) {
      navigation.navigate('Greeting', { nama });
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Card style={styles.card}>
          <Card.Title title="Masukkan Nama Kamu" />
          <Card.Content>
            <TextInput
              label="Nama"
              value={nama}
              onChangeText={setNama}
              mode="outlined"
              placeholder="Tulis nama kamu di sini..."
              style={styles.input}
            />

            <Button 
              mode="contained" 
              onPress={handleSubmit}
              disabled={!nama.trim()}
              style={styles.button}
            >
              Lanjut
            </Button>
          </Card.Content>
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// 🧩 Screen 2 — Greeting
function GreetingScreen({ route, navigation }) {
  const { nama } = route.params;

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="headlineLarge" style={styles.greeting}>
            Halo, {nama}! 👋
          </Text>
          <Text variant="bodyLarge" style={styles.subtext}>
            Senang banget bisa ketemu kamu di sini!
          </Text>

          <Button 
            mode="outlined" 
            onPress={() => navigation.goBack()}
            style={styles.button}
          >
            Kembali
          </Button>
        </Card.Content>
      </Card>
    </View>
  );
}

// 🧩 App utama
export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="Form"
            screenOptions={{
              headerStyle: { backgroundColor: '#6200ee' },
              headerTintColor: '#fff',
              headerTitleStyle: { fontWeight: 'bold' },
            }}
          >
            <Stack.Screen 
              name="Form" 
              component={FormScreen}
              options={{ title: 'Form Nama' }}
            />
            <Stack.Screen 
              name="Greeting" 
              component={GreetingScreen}
              options={{ title: 'Greeting' }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </PaperProvider>
    </SafeAreaProvider>
  );
}

// 🎨 Styles
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  card: {
    padding: 10,
  },
  input: {
    marginBottom: 20,
  },
  button: {
    marginTop: 10,
  },
  greeting: {
    textAlign: 'center',
    marginBottom: 10,
    color: '#6200ee',
  },
  subtext: {
    textAlign: 'center',
    marginBottom: 20,
    color: '#666',
  },
});
