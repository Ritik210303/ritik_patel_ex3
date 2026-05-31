import React, {useState} from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

type Directory = {
  id: number;
  title: string;
  icon: string;
  color: string;
  messages: string[];
};

const directories: Directory[] = [
  {
    id: 1,
    title: 'You',
    icon: '👤',
    color: '#ff5722',
    messages: [
      'Believe in yourself.',
      'You are stronger than you think.',
      'Keep improving every day.',
    ],
  },
  {
    id: 2,
    title: 'Home',
    icon: '🏠',
    color: '#81d4fa',
    messages: [
      'Home is where peace begins.',
      'Family time is the best time.',
      'Keep your home full of love.',
    ],
  },
  {
    id: 3,
    title: 'Love',
    icon: '❤️',
    color: '#2e86c1',
    messages: [
      'Love makes life beautiful.',
      'Be kind and caring.',
      'Small acts of love matter.',
    ],
  },
  {
    id: 4,
    title: 'Family',
    icon: '👨‍👩‍👧',
    color: '#5e35b1',
    messages: [
      'Family always supports you.',
      'Respect your family.',
      'Family is your first team.',
    ],
  },
  {
    id: 5,
    title: 'Friends',
    icon: '👫',
    color: '#ff4db8',
    messages: [
      'Good friends are a blessing.',
      'Friends make life fun.',
      'Support your friends in hard times.',
    ],
  },
  {
    id: 6,
    title: 'School',
    icon: '🏫',
    color: '#00bcd4',
    messages: [
      'Learning never stops.',
      'Education builds your future.',
      'Focus today for a better tomorrow.',
    ],
  },
];

function App(): React.JSX.Element {
  const [selectedDirectory, setSelectedDirectory] = useState<Directory | null>(
    null,
  );

  if (selectedDirectory) {
    return (
      <SafeAreaView style={styles.container}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => setSelectedDirectory(null)}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <Text style={[styles.heading, {color: selectedDirectory.color}]}>
          {selectedDirectory.title} Messages
        </Text>

        {selectedDirectory.messages.map((message, index) => (
          <View key={index} style={styles.messageBox}>
            <Text style={styles.messageText}>{message}</Text>
          </View>
        ))}
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.mainTitle}>Message Directory App</Text>
      <Text style={styles.subTitle}>Select a directory to view messages</Text>

      <ScrollView contentContainerStyle={styles.grid}>
        {directories.map(item => (
          <TouchableOpacity
            key={item.id}
            style={styles.card}
            onPress={() => setSelectedDirectory(item)}>
            <View style={[styles.circle, {backgroundColor: item.color}]}>
              <Text style={styles.icon}>{item.icon}</Text>
            </View>
            <Text style={[styles.cardTitle, {color: item.color}]}>
              {item.title}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 20,
  },
  mainTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#222222',
    marginTop: 20,
  },
  subTitle: {
    fontSize: 15,
    textAlign: 'center',
    color: '#666666',
    marginTop: 8,
    marginBottom: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingTop: 10,
  },
  card: {
    width: '47%',
    alignItems: 'center',
    marginBottom: 30,
  },
  circle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
  },
  icon: {
    fontSize: 35,
  },
  cardTitle: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: 'bold',
  },
  backButton: {
    marginTop: 10,
    marginBottom: 25,
  },
  backText: {
    fontSize: 18,
    color: '#007aff',
    fontWeight: '600',
  },
  heading: {
    fontSize: 27,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
  },
  messageBox: {
    backgroundColor: '#f5f5f5',
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 3,
  },
  messageText: {
    fontSize: 17,
    color: '#333333',
  },
});

export default App;