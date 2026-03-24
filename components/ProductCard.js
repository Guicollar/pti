import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

const ProductCard = ({ data }) => {
  if (!data) return null;

  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.7}>
      <View style={styles.infoContainer}>
        <Text style={styles.title}>{data.name}</Text>
        
        <View style={styles.detailsRow}>
          <Text style={styles.fireEmoji}>🔥</Text>
          <Text style={styles.caloriesText}>{data.calories} Calories</Text>
        </View>

        <Text style={styles.price}>${data.price.toFixed(2)}</Text>
      </View>

    <Image 
    source={typeof data.image === 'string' ? { uri: data.image } : data.image} 
    style={styles.productImage} 
    resizeMode="contain" 
    />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 15,
    marginVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // Sombras para Android e iOS
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  infoContainer: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  fireEmoji: {
    fontSize: 14,
    marginRight: 4,
  },
  caloriesText: {
    fontSize: 14,
    color: '#AAA',
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFB800', // Amarelo do protótipo
  },
  productImage: {
    width: 90,
    height: 90,
    marginLeft: 10,
  },
});

export default ProductCard;