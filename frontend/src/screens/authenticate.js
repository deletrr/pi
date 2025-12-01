import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

// Imports necessários
import AsyncStorage from '@react-native-async-storage/async-storage';
import { login } from "../services/api";

export default function Authenticate({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin() {
    if (!email || !password) {
      return Alert.alert("Atenção", "Preencha e-mail e senha.");
    }

    try {
      const response = await login(email, password);
      
      // O backend retorna { auth: true, token: '...', user: { team: '...' } }
      const { token, user } = response.data;

      // Salvar token para persistência da sessão
      await AsyncStorage.setItem('userToken', token);
      
      // Lógica de navegação baseada no estado do usuário
      if (user.team) {
        // Se já tem time, vai direto pra Home
        navigation.navigate("home", { team: user.team });
      } else {
        // Se não tem time, vai para o fluxo de onboarding
        navigation.navigate("Carousel");
      }

    } catch (error) {
      const errorMessage = error.response?.data?.error || "Falha ao entrar. Verifique suas credenciais.";
      Alert.alert("Erro de Autenticação", errorMessage);
    }
  }

  return (
    <ImageBackground
      source={require("../assets/register.png")} 
      style={styles.bg}
      resizeMode="cover"
    >
      <View style={styles.content}>

        <Text style={styles.title}>Continue de onde parou!</Text>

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

        <TouchableOpacity
          style={styles.btnGreen}
          onPress={handleLogin}
        >
          <Text style={styles.btnGreenText}>Continuar</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Register")}>
          <Text style={styles.loginText}>
            Não tem conta? <Text style={styles.link}>Cadastre-se</Text>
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