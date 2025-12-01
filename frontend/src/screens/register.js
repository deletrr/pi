import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Alert, // Importado para feedbacks
} from "react-native";

// Import da função de registro criada no api.js
import { register } from "../services/api";

export default function Register({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  async function handleRegister() {
    // Validações básicas
    if (!name || !email || !password || !confirmPassword) {
      return Alert.alert("Erro", "Por favor, preencha todos os campos.");
    }

    if (password !== confirmPassword) {
      return Alert.alert("Erro", "As senhas não coincidem.");
    }

    try {
      await register(name, email, password);
      
      Alert.alert("Sucesso", "Cadastro realizado! Faça login para continuar.", [
        { text: "OK", onPress: () => navigation.navigate("Authenticate") }
      ]);
      
    } catch (error) {
      const errorMessage = error.response?.data?.error || "Ocorreu um erro ao cadastrar.";
      Alert.alert("Erro no Cadastro", errorMessage);
    }
  }

  return (
    <ImageBackground
      source={require("../assets/register.png")}
      style={styles.bg}
      resizeMode="cover"
    >
      <View style={styles.content}>
        <Text style={styles.title}>Acelere o seu aprendizado!</Text>

        <TextInput
          placeholder="Nome"
          placeholderTextColor="#555"
          style={styles.input}
          value={name}
          onChangeText={setName}
        />

        <TextInput
          placeholder="Email"
          placeholderTextColor="#555"
          style={styles.input}
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          placeholder="Senha"
          secureTextEntry
          placeholderTextColor="#555"
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />

        <TextInput
          placeholder="Confirmar a senha"
          secureTextEntry
          placeholderTextColor="#555"
          style={styles.input}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />

        <TouchableOpacity
          style={styles.btnGreen}
          onPress={handleRegister}
        >
          <Text style={styles.btnGreenText}>Cadastrar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate("Authenticate")}
        >
          <Text style={styles.loginText}>
            Já possui conta? <Text style={styles.link}>Entrar</Text>
          </Text>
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
    bottom: 90,
    left: 0,
    right: 0,
    alignItems: "center",
    gap: 14,
  },

  title: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 10,
  },

  input: {
    backgroundColor: "#fff",
    width: "75%",
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 100,
    fontSize: 14,
    color: "#000",
  },

  btnGreen: {
    backgroundColor: "#0BB67A",
    width: "75%",
    paddingVertical: 13,
    borderRadius: 100,
    alignItems: "center",
    marginTop: 4,
  },

  btnGreenText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  loginText: {
    color: "#ddd",
    marginTop: 6,
    fontSize: 14,
  },

  link: {
    color: "#0BB67A",
    fontWeight: "700",
  },
});