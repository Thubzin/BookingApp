import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function HotelDetailsScreen({ route }) {
  const { hotel } = route.params;

  return (
    <View style={styles.container}>
      <Image source={{ uri: hotel.image }} style={styles.image} />
      <Text style={styles.name}>{hotel.name}</Text>
      <Text style={styles.location}>{hotel.location}</Text>
      <Text style={styles.details}>⭐ {hotel.rating} | ${hotel.price} / night</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#fff' },
  image: { width: '100%', height: 250, borderRadius: 10, marginBottom: 15 },
  name: { fontSize: 22, fontWeight: 'bold' },
  location: { fontSize: 16, color: 'gray', marginVertical: 5 },
  details: { fontSize: 16, color: '#555' },
});
