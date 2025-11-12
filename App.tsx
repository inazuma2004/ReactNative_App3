import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  Button,
  ScrollView,
  StyleSheet,
  Alert,
  SafeAreaView,
} from 'react-native';

export default function ProfilStatique(): React.JSX.Element {
  const [nome, setNome] = useState('Ali Bennani');
  const [message, setMessage] = useState('Bonjour ! 👋 Bienvenue sur mon profil.');

  const handleButtonPress = () => {
    Alert.alert('Succès !', 'Vous avez appuyé sur le bouton 🎉');
  };

  return (
    <SafeAreaView style={styles.safeContainer}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Photo de profil - Image locale */}
        <Image
          source={require('./assets/avatar.png')}
          style={styles.avatar}
        />

        {/* Titre */}
        <Text style={styles.title}>Profil Utilisateur</Text>

        {/* Champ Nom */}
        <Text style={styles.label}>Nom :</Text>
        <TextInput
          style={styles.input}
          placeholder="Entrez votre nom"
          editable={true}
          value={nome}
          onChangeText={setNome}
        />

        {/* Champ Email */}
        <Text style={styles.label}>Email :</Text>
        <TextInput
          style={styles.input}
          placeholder="Email"
          editable={false}
          value="ali.bennani@email.com"
        />

        {/* Champ Téléphone */}
        <Text style={styles.label}>Téléphone :</Text>
        <TextInput
          style={styles.input}
          placeholder="Téléphone"
          editable={false}
          value="+212 6XX XXX XXX"
        />

        {/* Message */}
        <Text style={styles.label}>Message :</Text>
        <Text style={styles.message}>{message}</Text>

        {/* Bouton */}
        <View style={styles.buttonContainer}>
          <Button
            title="Afficher une alerte"
            onPress={handleButtonPress}
            color="#007AFF"
          />
        </View>

        {/* Bouton secondaire */}
        <View style={styles.buttonContainer}>
          <Button
            title="Réinitialiser le profil"
            onPress={() => {
              setNome('Ali Bennani');
              setMessage('Bonjour ! 👋 Bienvenue sur mon profil.');
            }}
            color="#FF9500"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    padding: 20,
    alignItems: 'center',
    flexGrow: 1,
  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
    borderWidth: 4,
    borderColor: '#007AFF',
    resizeMode: 'cover',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
    textAlign: 'center',
  },
  label: {
    alignSelf: 'flex-start',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
    color: '#555',
    marginTop: 15,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    marginBottom: 15,
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
    fontSize: 14,
    color: '#333',
  },
  message: {
    fontSize: 16,
    color: '#666',
    marginBottom: 25,
    marginTop: 5,
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 24,
  },
  buttonContainer: {
    width: '100%',
    marginVertical: 10,
    borderRadius: 8,
    overflow: 'hidden',
  },
});