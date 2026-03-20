import React, { useState } from 'react';
import { StyleSheet, Text, View, Button, FlatList } from 'react-native';
import * as Contacts from 'expo-contacts';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {

  const [contacts, setContacts] = useState([]);

  const getContacts = async () => {
    const { status } = await Contacts.requestPermissionsAsync();

    if (status === 'granted') {
      const { data } = await Contacts.getContactsAsync({
        fields: [Contacts.Fields.PhoneNumbers],
      });

      if (data.length > 0) {
        setContacts(data);
      }

    } else {
      alert('Permission to access contacts was denied');
    }
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <FlatList style={styles.list}
          data={contacts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.contact}>
              <Text style={styles.nameText}>{item.name}</Text>
              <Text style={styles.phoneText}>{item.phoneNumbers.length > 0 ? item.phoneNumbers[0].number : 'No phone number'}</Text>
            </View>
          )}
        />

        <View style={styles.buttonContainer}>
          <Button title='Get contacts' onPress={getContacts} />
        </View>

      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  list: {
    flex: 1,
    width: '100%',
  },

  contact: {
    padding: 15,
  },

  nameText: {
    fontSize: 16,
  },

  phoneText: {
    fontSize: 16
  },

  buttonContainer: {
    padding: 15
  },
});
