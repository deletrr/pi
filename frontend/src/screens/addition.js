import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function CourseScreen({ navigation }) {
  const lessons = [
    { id: "2", title: "2. Multiplicação", time: "10:36", thumb: require("../assets/class2.png"), done: true },
    { id: "3", title: "3. Divisão", time: "30:27", thumb: require("../assets/class3.png"), done: true },
    { id: "4", title: "4. Expressões Numéricas", time: "28:55", thumb: require("../assets/class4.png"), done: false },
    { id: "5", title: "5. Exercícios", time: "28:55", thumb: require("../assets/class5.png"), done: false },
    { id: "6", title: "6. Radiciação", time: "28:55", thumb: require("../assets/class6.png"), done: false },
  ];

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => {
        // Abre a tela Exercise quando clicar na aula 5
        if (String(item.id) === "5") {
          navigation.navigate("Exercise");
        }
      }}
    >
      <Image source={item.thumb} style={styles.thumb} />

      <View style={{ flex: 1 }}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardTime}>{item.time}</Text>
      </View>

      {item.done ? (
        <Ionicons name="checkmark-circle" size={30} color="#00C77A" />
      ) : (
        <Ionicons name="ellipse-outline" size={30} color="#00C77A" />
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={32} color="#fff" />
        </TouchableOpacity>

        <Image
          source={require("../assets/logoRio.png")}
          style={styles.logoRio}
        />
      </View>

      <Text style={styles.title}>Matemática Básica</Text>

      <Image
        source={require("../assets/class1.png")}
        style={styles.banner}
      />

      <View style={styles.filterRow}>
        <TouchableOpacity
          style={styles.filterItem}
          onPress={() => navigation.navigate("Schoolbook")}
        >
          <Ionicons name="book-outline" size={22} color="#fff" />
          <Text style={styles.filterText}>Apostila</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.filterItem}
          onPress={() => navigation.navigate("Test")}
        >
          <Ionicons name="list-outline" size={22} color="#fff" />
          <Text style={styles.filterText}>Simulado</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.filterItem}>
          <Ionicons name="pie-chart-outline" size={22} color="#fff" />
          <Text style={styles.filterText}>Progresso</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={lessons}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 160 }}
      />

      <View style={styles.menuContainer}>
        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="home" size={26} color="#fff" />
          <Text style={styles.menuText}>Inicio</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="bar-chart" size={26} color="#fff" />
          <Text style={styles.menuText}>Progresso</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="trophy" size={26} color="#fff" />
          <Text style={styles.menuText}>Ranking</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="person" size={26} color="#fff" />
          <Text style={styles.menuText}>Perfil</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#021C2A",
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 18,
    marginBottom: 18,
  },

  logoRio: {
    width: 45,
    height: 45,
    resizeMode: "contain",
  },

  title: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 20,
  },

  banner: {
    width: "100%",
    height: 165,
    borderRadius: 14,
    resizeMode: "cover",
    marginBottom: 22,
  },

  filterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 14,
    marginBottom: 25,
    paddingHorizontal: 4,
  },

  filterItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#082636",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
  },

  filterText: {
    color: "#fff",
    fontSize: 14,
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#082636",
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
    alignItems: "center",
  },

  thumb: {
    width: 95,
    height: 70,
    borderRadius: 8,
    marginRight: 14,
  },

  cardTitle: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 3,
  },

  cardTime: {
    color: "#9FB3C6",
    fontSize: 13,
  },

  menuContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 90,
    backgroundColor: "#072040",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingBottom: 20,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.08)",
  },

  menuItem: {
    alignItems: "center",
  },

  menuText: {
    color: "#fff",
    fontSize: 12,
    marginTop: 4,
  },
});
