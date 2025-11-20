import { View, Text, Image, ScrollView, StyleSheet } from "react-native";

export default function Curriculo() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={{
          uri: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
        }}
        style={styles.foto}
      />

      <Text style={styles.nome}>Arthur Rodrigues do Nascimento</Text>
      <Text style={styles.idade}>17 anos</Text>

      <View style={styles.secao}>
        <Text style={styles.titulo}>🎓 Formação</Text>
        <Text style={styles.texto}>
          Estudo em escola pública e estou cursando o 2º semestre do curso
          Técnico em Desenvolvimento de Sistemas na ETEC.
        </Text>
      </View>

      <View style={styles.secao}>
        <Text style={styles.titulo}>💡 Interesses</Text>
        <Text style={styles.texto}>
          Sou cristão e tenho interesse em seguir carreira como advogado ou
          economista. Gosto de aprender, desenvolver novas habilidades e entender
          como o mundo funciona.
        </Text>
      </View>

      <View style={styles.secao}>
        <Text style={styles.titulo}>⚙️ Habilidades</Text>
        <Text style={styles.texto}>
          • Lógica de programação {"\n"}
          • Trabalho em equipe {"\n"}
          • Comunicação e responsabilidade
        </Text>
      </View>

      <Text style={styles.rodape}>📍 ETEC – Curso Técnico em Desenvolvimento de Sistemas</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f9f9f9",
    padding: 20,
  },
  foto: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },
  nome: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#222",
  },
  idade: {
    fontSize: 16,
    color: "#555",
    marginBottom: 15,
  },
  secao: {
    width: "100%",
    marginVertical: 10,
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  titulo: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 5,
  },
  texto: {
    fontSize: 15,
    color: "#555",
    textAlign: "justify",
  },
  rodape: {
    marginTop: 20,
    fontSize: 14,
    color: "#888",
    textAlign: "center",
  },
});
