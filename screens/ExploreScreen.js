import React, { useState } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, ActivityIndicator, Picker } from 'react-native';
import { hotels as sampleHotels } from '../data/hotels';
import hotel1 from '../assets/hotel1.png';
import hotel2 from '../assets/hotel2.png';
import hotel3 from '../assets/hotel3.png';


export default function ExploreScreen({ navigation }) {
  const [loading, setLoading] = useState(false);
  const [hotelList, setHotelList] = useState(sampleHotels);
  const [sortOption, setSortOption] = useState('rating');

  const handleSort = (option) => {
    setSortOption(option);
    const sorted = [...hotelList].sort((a, b) =>
      option === 'price' ? a.price - b.price : b.rating - a.rating
    );
    setHotelList(sorted);
  };

  const renderHotel = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('HotelDetails', { hotel: item })}
    >
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.location}>{item.location}</Text>
        <Text style={styles.details}>⭐ {item.rating} | ${item.price} / night</Text>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (!hotelList.length) {
    return (
      <View style={styles.loading}>
        <Text>No hotels available.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Explore Hotels</Text>
      {/* Sorting Picker */}
      <View style={styles.sortContainer}>
        <Text>Sort by: </Text>
        <Picker
          selectedValue={sortOption}
          style={{ width: 150 }}
          onValueChange={(itemValue) => handleSort(itemValue)}
        >
          <Picker.Item label="Rating" value="rating" />
          <Picker.Item label="Price" value="price" />
        </Picker>
      </View>

      <FlatList
        data={hotelList}
        keyExtractor={(item) => item.id}
        renderItem={renderHotel}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  sortContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  card: { marginBottom: 15, borderRadius: 10, overflow: 'hidden', backgroundColor: '#f9f9f9', elevation: 2 },
  image: { width: '100%', height: 180 },
  info: { padding: 10 },
  name: { fontSize: 18, fontWeight: 'bold' },
  location: { color: 'gray', marginVertical: 3 },
  details: { color: '#555' },
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
