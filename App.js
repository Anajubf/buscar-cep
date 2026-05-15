import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, StyleSheet, Alert, Image, ScrollView } from 'react-native';

export default function App() {
  const [titulo, setTitulo] = useState('');
  const [livros, setLivros] = useState([]);
  const [loading, setLoading] = useState(false);

async function buscarLivro() {
  if (titulo.length < 3) {
    Alert.alert('Atenção', 'Digite pelo menos 3 caracteres para a busca.');
    return;
  }

  setLivros([]);
  setLoading(true);

  try {
    const resposta = await fetch(`https://openlibrary.org/search.json?title=${titulo}`);
    const dados = await resposta.json();

    if(!dados.docs || dados.docs.length === 0) {
      Alert.alert('Não encontrado', 'Nenhum livro encontrado com este titulo.');
      return;
    }

    setLivros(dados.docs.slice(0, 5));
  } catch (erro) {
    Alert.alert('Erro', 'Não foi possível buscar o livro.');
  } finally {
    setLoading(false);
  }
}

return (
  <View style={styles.container}>
    <Text style={styles.titulo}> Buscar Livros 💫</Text>

    <TextInput
    style={styles.input}
    placeholder="Digite o título do livro."
    value={titulo}
    onChangeText={setTitulo}
    />

    <TouchableOpacity style={styles.botao} onPress={buscarLivro}>
      <Text style={styles.botaoTexto}>Buscar na Biblioteca</Text>
    </TouchableOpacity>

    {loading && <ActivityIndicator size="large" color="#1565C0" style={{ marginTop: 24}} /> }

<ScrollView style={{ marginTop: 20}} showsVerticalScrollIndicator={false}>
  {livros.map((livro, index) => (
    <View key={index} style={styles.card}>
      <Image source={{ uri: `https://covers.openlibrary.org/b/id/${livro.cover_i}-M.jpg` }}
      style={styles.capa} />
      <View style={styles.semImagemBox}>
        <Text style={styles.semImagemTexto}>Sem Capa</Text>
      </View>

      <View style={{ marginLeft: 15, flex: 1 }}>
        <Text style={{ fontWeight: 'bold', fontSize: 16 }}>{livro.title}</Text>
        <Text style={styles.item}>Autor: {livro.author_name ? livro.author_name[0] : 'N/A'}</Text>
        <Text style={styles.item}>Ano: {livro.first_publish_year}</Text>
      </View>

    </View>
  ))}
</ScrollView>
  </View>
);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 80,
    backgroundColor: '#e9e4ff',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 32,
    color: '#401394',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 18,
    backgroundColor: '#fff',
    marginBottom: 12,
    },
botao: {
  backgroundColor: '#401394',
  padding: 14,
  borderRadius: 8,
  alignItems: 'center',
},
botaoTexto: {
  color: '#fff',
  fontSize: 16,
  fontWeight: 'bold',
},
resultado: {
  marginTop: 32,
  backgroundColor: '#fff',
  borderRadius: 8,
  padding: 16,
  borderLeftColor: 4,
},
item: {
  fontSize: 16,
  color: '#333',
},
card: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 15,
    flexDirection: 'row', // Alinha imagem ao lado do texto
    alignItems: 'center',
    elevation: 3, // Sombra no Android
    shadowColor: '#000', // Sombra no iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  capa: {
    width: 60,
    height: 90,
    borderRadius: 6,
    backgroundColor: '#f0f0f0',
  },
  semImagemBox: {
    width: 60,
    height: 90,
    backgroundColor: '#ddd',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  semImagemTexto: {
    fontSize: 10,
    color: '#777',
    textAlign: 'center',
  },
  item: {
    fontSize: 14,
    color: '#333',
    marginTop: 2,
  },
});