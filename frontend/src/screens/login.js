import React from "react";
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function Login({ navigation }) {
  return (
    <ImageBackground
      source={require("../assets/login.png")}
      style={styles.bg}
      resizeMode="cover"
    >
      <View style={styles.content}>
        <Text style={styles.title}>Cruze a linha de chegada!</Text>

        <TouchableOpacity
          style={styles.btnGreen}
          onPress={() => navigation.navigate("Register")}
        >
          <Text style={styles.btnGreenText}>
            Não tem conta? <Text style={styles.btnGreenBold}>Cadastre-se</Text>
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btnWhite}
          onPress={() => navigation.navigate("Authenticate")}
        >
          <Text style={styles.btnWhiteText}>Entrar com o email</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    width: "100%",
    height: "100%",
  },

  content: {
    position: "absolute",
    bottom: 240,
    left: 0,
    right: 0,
    alignItems: "center",
    gap: 14,
  },

  title: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 8,
  },

  btnGreen: {
    backgroundColor: "#0BB67A",
    paddingVertical: 13,
    width: "70%",
    borderRadius: 100,
    alignItems: "center",
  },

  btnGreenText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },

  btnGreenBold: {
    fontWeight: "bold",
  },

  btnWhite: {
    backgroundColor: "#fff",
    paddingVertical: 13,
    width: "70%",
    borderRadius: 100,
    alignItems: "center",
  },

  btnWhiteText: {
    color: "#000",
    fontSize: 15,
    fontWeight: "600",
  },
});
