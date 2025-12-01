import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Apostila1({ navigation }) {
  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <View style={styles.pointsBadge}>
          <Text style={styles.pointsText}>760 pts</Text>
        </View>

        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={28} color="#fff" />
        </TouchableOpacity>
      </View>

      <Image
        source={require("../assets/schoolbook.png")}
        style={styles.bookImage}
        resizeMode="cover"
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000", 
    alignItems: "center",
  },

  header: {
    width: "100%",
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 15,
    backgroundColor: "#000",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  pointsBadge: {
    backgroundColor: "#fff",
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 8,
  },

  pointsText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#000",
  },

  bookImage: {
    width: "100%",
    height: "85%",
  },
});
