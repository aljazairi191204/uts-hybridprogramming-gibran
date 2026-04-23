import React from 'react';
import { View, Text, FlatList, StyleSheet, useWindowDimensions, SafeAreaView } from 'react-native';
import products from '../data/products';
import ProductCard from '../components/ProductCard';

const HomeScreen = ({ navigation }) => {
  const { width } = useWindowDimensions();
  
  // Tentukan jumlah kolom berdasarkan lebar layar (Breakdown: 768px)
  const numColumns = width < 768 ? 1 : 2;

  // Key extractor agar FlatList merefresh saat numColumns berubah (penting untuk web/tablet)
  const key = `list-${numColumns}`;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Umuka Store</Text>
        <Text style={styles.subtitle}>Temukan Produk Terbaik</Text>
      </View>
      
      <FlatList
        key={key}
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard 
            product={item} 
            onPress={() => navigation.navigate('Detail', { product: item })} 
          />
        )}
        numColumns={numColumns}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA', // Abu-abu sangat muda
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  listContent: {
    padding: 8,
  },
});

export default HomeScreen;
