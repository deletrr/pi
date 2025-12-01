import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet, Alert, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { getUserProfile, addPoints, getExercisesByLesson } from "../services/api";

export default function Exercise({ navigation, route }) {
  const { lessonId } = route.params; // Recebe o ID da aula
  
  const [loading, setLoading] = useState(true);
  const [questionData, setQuestionData] = useState(null);
  
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [points, setPoints] = useState(0);

  // Carrega pontos e exercício
  useEffect(() => {
    async function init() {
      try {
        // 1. Carrega Perfil (Pontos)
        const profileRes = await getUserProfile();
        setPoints(profileRes.data.points);

        // 2. Carrega Exercício da Aula
        const exercisesRes = await getExercisesByLesson(lessonId);
        
        if (exercisesRes.data && exercisesRes.data.length > 0) {
            setQuestionData(exercisesRes.data[0]); // Pega o primeiro exercício para demo
        } else {
            Alert.alert("Aviso", "Esta aula ainda não possui exercícios cadastrados.");
            navigation.goBack();
        }
      } catch (err) {
        console.log(err);
        Alert.alert("Erro", "Falha ao carregar exercício.");
        navigation.goBack();
      } finally {
        setLoading(false);
      }
    }
    init();
  }, [lessonId]);

  async function confirmar() {
    if (confirmed) {
      navigation.goBack(); 
      return;
    }

    setConfirmed(true);

    if (selected === questionData.correct_option_id) {
      try {
        const res = await addPoints(50); // +50 pontos
        setPoints(res.data.currentPoints);
        Alert.alert("Correto!", "Você ganhou +50 pontos!");
      } catch (error) {
        Alert.alert("Erro", "Erro ao salvar pontos.");
      }
    } else {
      Alert.alert("Incorreto", "Tente novamente na próxima!");
    }
  }

  if (loading || !questionData) {
    return (
      <View style={[styles.container, {justifyContent:'center', alignItems:'center'}]}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <View style={styles.pointsBox}>
          <Text style={styles.pointsText}>{points} pts</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={26} color="#fff" />
        </TouchableOpacity>
      </View>

      <Image source={require("../assets/logo.png")} style={styles.logoFundo} resizeMode="contain" />

      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `50%` }]} />
      </View>

      <Text style={styles.question}>
        {questionData.question_text}
      </Text>

      {questionData.options.map((item) => {
        let background = "#DFE1E8";
        let border = "#DFE1E8";

        // Lógica de cores (Selecionado, Correto, Errado)
        if (selected === item.id && !confirmed) {
          background = "#C8CBD3";
          border = "#C8CBD3";
        }
        if (confirmed) {
          if (item.id === questionData.correct_option_id) {
            background = "#3ABF7C"; // Verde (Correta)
            border = "#3ABF7C";
          } else if (item.id === selected && selected !== questionData.correct_option_id) {
            background = "#E57373"; // Vermelho (Errada escolhida)
            border = "#E57373";
          }
        }

        return (
          <TouchableOpacity
            key={item.id}
            style={[styles.option, { backgroundColor: background, borderColor: border }]}
            onPress={() => !confirmed && setSelected(item.id)}
            disabled={confirmed}
          >
            <Text style={styles.optionText}>{item.text}</Text>
          </TouchableOpacity>
        );
      })}

      <TouchableOpacity
        style={[styles.button, { backgroundColor: selected ? "#fff" : "#5c6275" }]}
        disabled={!selected}
        onPress={confirmar}
      >
        <Text style={styles.buttonText}>{confirmed ? "Concluir" : "Confirmar"}</Text>
      </TouchableOpacity>
    </View>
  );
}

// (Mantenha os estilos originais do exercise.js abaixo...)
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#011b34", paddingHorizontal: 22, paddingTop: 60 },
  topBar: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  pointsBox: { backgroundColor: "#fff", paddingHorizontal: 14, paddingVertical: 6, borderRadius: 8 },
  pointsText: { fontSize: 15, fontWeight: "bold", color: "#000" },
  logoFundo: { position: "absolute", top: 130, width: "100%", height: 150, opacity: 0.9 },
  progressBar: { width: "100%", height: 12, backgroundColor: "#334457", borderRadius: 10, marginTop: 35, overflow: "hidden" },
  progressFill: { height: "100%", backgroundColor: "#3ABF7C" },
  question: { color: "#fff", fontSize: 20, marginTop: 40, marginBottom: 35, fontWeight: "600", lineHeight: 28 },
  option: { width: "100%", paddingVertical: 20, paddingHorizontal: 18, borderRadius: 14, borderWidth: 2, marginBottom: 18 },
  optionText: { fontSize: 18, color: "#000", fontWeight: "500" },
  button: { width: "100%", paddingVertical: 18, borderRadius: 14, marginTop: 25, alignItems: "center" },
  buttonText: { color: "#000", fontWeight: "bold", fontSize: 18 },
});