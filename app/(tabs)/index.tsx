import { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TextInput,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

export default function HomeScreen() {
  const [products, setProducts] = useState<any[]>([]);
  const [filtered, setFiltered] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    try {
      setError('');

      const response = await fetch('https://fakestoreapi.com/products');

      if (!response.ok) {
        throw new Error('Помилка');
      }

      const data = await response.json();

      setProducts(data);
      setFiltered(data);
    } catch {
      setError("Немає інтернет-з'єднання");
    } finally {
      setLoading(false);
    }
  }

  function searchProducts(text: string) {
    setSearch(text);

    const result = products.filter((item) =>
      item.title.toLowerCase().includes(text.toLowerCase())
    );

    setFiltered(result);
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error !== '') {
    return (
      <View style={styles.center}>
        <Text>{error}</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <TextInput
        placeholder="Пошук..."
        style={styles.input}
        value={search}
        onChangeText={searchProducts}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={{ uri: item.image }}
              style={styles.image}
              resizeMode="contain"
            />

            <Text style={styles.title}>
              {item.title}
            </Text>

            <Text style={styles.price}>
              ${item.price}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    margin: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
  },

  card: {
    margin: 10,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
    elevation: 3,
  },

  image: {
    width: '100%',
    height: 150,
  },

  title: {
    marginTop: 10,
    fontWeight: 'bold',
    fontSize: 16,
  },

  price: {
    marginTop: 5,
    color: 'green',
    fontSize: 18,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});