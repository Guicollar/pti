import React from 'react';
import { StyleSheet, View, FlatList, SafeAreaView, Text, StatusBar } from 'react-native';
import ProductCard from '../../components/ProductCard';

// JSON de dados conforme solicitado no enunciado
const PRODUTOS_JSON = [
  {
    id: '1',
    name: 'Beef Burger',
    calories: 70,
    price: 12.00,
    image: 'https://cdn-icons-png.flaticon.com/512/3075/3075977.png', 
  },
  {
    id: '2',
    name: 'Pancakes',
    calories: 60,
    price: 15.00,
    image: require('../../assets/images/pancake.png'),
  },
];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.headerContainer}>
        <Text style={styles.headerTitle}>Card de Produto</Text>
      </View>