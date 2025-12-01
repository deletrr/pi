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

export default function Module({ navigation }) {
  const lessons = [
    { id: "1", title: "1. Adição e Subtração", time: "10:36", thumbnail: require("../assets/class1.png"), completed: true },
    { id: "2", title: "2. Multiplicação", time: "10:36", thumbnail: require("../assets/class2.png"), completed: true },
    { id: "3", title: "3. Divisão", time: "30:27", thumbnail: require("../assets/class3.png"), completed: true },
    { id: "4", title: "4. Expressões Numéricas", time: "28:55", thumbnail: require("../assets/class4.png"), completed: false },
    { id: "5", title: "5. Exercícios", time: "28:55", thumbnail: require("../assets/class5.png"), completed: false },
    { id: "6", title: "6. Radiciação", time: "28:55", thumbnail: require("../assets/class6.png"), completed: false },
  ];

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => {
        if (item.id === "1") {
          navigation.navigate("Addition");
        }
      }}
    >
      <Image source={item.thumbnail} style={styles.thumb} />

      <View style={{ flex: 1 }}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardTime}>{item.time}</Text>
      </View>

      {item.completed ? (
        <Ionicons name="checkmark-circle" size={30} color="#0BB67A" />
      ) : (
        <Ionicons name="ellipse-outline" size={30} color="#0BB67A" />
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={33} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Matemática Básica</Text>

        <Image source={require("../assets/logo.png")} style={styles.logo} />
      </View>

      {/* PROGRESS CIRCLE */}
      <View style={styles.progressCircle}></View>

      {/* LISTA */}
      <FlatList
        data={lessons}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 180 }}
      />

      {/* MENU INFERIOR */}
      <View style={styles.menuContainer}>
        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="home" size={26} color="#fff" />
          <Text style={styles.menuText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="play-circle" size={26} color="#fff" />
          <Text style={styles.menuText}>Aulas</Text>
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
    paddingHorizontal: 18,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 18,
    marginBottom: 28,
  },

  headerTitle: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "700",
    position: "absolute",
    left: 55,
  },

  logo: {
    width: 45,
    height: 45,
    resizeMode: "contain",
  },

  progressCircle: {
    width: 30,
    height: 30,
    borderWidth: 3,
    borderColor: "#0BB67A",
    borderRadius: 15,
    position: "absolute",
    right: 18,
    top: 92,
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
    marginBottom: 4,
  },

  cardTime: {
    color: "#9FB3C6",
    fontSize: 14,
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
