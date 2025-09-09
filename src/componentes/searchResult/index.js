import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  Dimensions,
  TouchableOpacity
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';

export default function PesquisaFilmes() {
  const [pesquisaFilmes, setFilmes] = useState([]);
  const route = useRoute();
  const navigation = useNavigation();

  useEffect(() => {
    async function buscaFilmes() {
      const url = `https://api.themoviedb.org/3/search/movie?query=${route.params.Pesquisa}&include_adult=false&language=pt-br&page=1`;
      const options = {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjNTEyZWJkNTExZTdhZWQzNWZkNzE0MzE2ZTU0YmMwMCIsIm5iZiI6MTc1NTcwNjk5NS4wMDcsInN1YiI6IjY4YTVmNjczM2JjZGE4ZjBhZmZkMjc5NCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.kVJb8PiBJYPHS9BfuRiNIP4o8NF-Ff26a2Qz8F-66Ew'
        }
      };
      const response = await fetch(url, options);
      const data = await response.json();
      setFilmes(data.results);
    }

    buscaFilmes();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Resultados para: {route.params.Pesquisa}</Text>
      <FlatList
        data={pesquisaFilmes}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.mainContent}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate('Detalhes', {
                imagem: item.poster_path,
                titulo: item.title,
                nota: item.vote_average,
                descricao: item.overview,
                plataforma: item.release_date
              })
            }
          >
            <Image
              style={styles.poster}
              source={{ uri: `https://image.tmdb.org/t/p/w500${item.poster_path}` }}
            />
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.vote}>⭐ Nota: {item.vote_average}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const screenWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    alignItems: 'center',
    paddingTop: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#f0f0f0',
    marginVertical: 20,
    textAlign: 'center',
  },
  mainContent: {
    alignItems: 'center',
    paddingBottom: 50,
  },
  card: {
    backgroundColor: '#252525',
    borderRadius: 12,
    width: screenWidth * 0.9,
    marginBottom: 20,
    alignItems: 'center',
    padding: 15,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 5,
  },
  poster: {
    width: '100%',
    height: 300,
    borderRadius: 10,
    marginBottom: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#e0e0e0',
    marginBottom: 5,
    textAlign: 'center',
  },
  vote: {
    fontSize: 14,
    color: '#bdbdbd',
    fontWeight: '500',
  },
});