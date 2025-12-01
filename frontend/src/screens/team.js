import React, { useState } from "react";
import { 
  View, 
  Text, 
  TouchableOpacity, 
  Image, 
  StyleSheet, 
  Alert 
} from "react-native";

// Import da função de atualização de time criada no api.js
import { updateTeam } from "../services/api";

export default function Team({ navigation }) {
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [loading, setLoading] = useState(false); // Estado opcional para feedback visual

  const teams = [
    { id: "mercedes", img: require("../assets/teamMercedes.png") },
    { id: "mclaren", img: require("../assets/teamMclaren.png") },
    { id: "redbull", img: require("../assets/teamRedbull.png") },
    { id: "aston", img: require("../assets/teamAston.png") },
  ];

  async function handleConfirm() {
    if (!selectedTeam) return;

    setLoading(true);
    try {
      // 1. Chama a rota da API (PUT /users/team)
      await updateTeam(selectedTeam);

      // 2. Só navega após sucesso
      // Passamos o param 'team' para a Home usar imediatamente se necessário,
      // mas o ideal é a Home buscar do perfil atualizado.
      navigation.navigate("home", { team: selectedTeam });
      
    } catch (error) {
      // 3. Se falhar, mostra alerta
      const errorMessage = error.response?.data?.error || "Não foi possível confirmar sua equipe. Tente novamente.";
      Alert.alert("Erro", errorMessage);
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Escolha sua Equipe</Text>
      <Text style={styles.subtitle}>
        Sua equipe é definitiva. Escolha sabiamente!
      </Text>

      <View style={styles.row}>
        
        <Image
          source={require("../assets/logo.png")}
          style={styles.logoOverlay}
          resizeMode="contain"
        />

        <TouchableOpacity
          style={[
            styles.card,
            selectedTeam === "ferrari" && styles.selectedCard
          ]}
          onPress={() => setSelectedTeam("ferrari")}
          activeOpacity={0.8}
        >
          <Image
            source={require("../assets/teamFerrari.png")}
            style={[
              styles.cardImage,
              selectedTeam && selectedTeam !== "ferrari" && { opacity: 0.3 }
            ]}
          />
        </TouchableOpacity>

      </View>

      <View style={styles.grid}>
        {teams.map((team) => (
          <TouchableOpacity
            key={team.id}
            style={[
              styles.card,
              selectedTeam === team.id && styles.selectedCard
            ]}
            onPress={() => setSelectedTeam(team.id)}
            activeOpacity={0.8}
          >
            <Image
              source={team.img}
              style={[
                styles.cardImage,
                selectedTeam && selectedTeam !== team.id && { opacity: 0.3 }
              ]}
            />
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={[styles.button, (!selectedTeam || loading) && { opacity: 0.4 }]}
        disabled={!selectedTeam || loading}
        onPress={handleConfirm}
      >
        <Text style={styles.buttonText}>
          {loading ? "Salvando..." : "Confirmar"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#051935",
    alignItems: "center",
    paddingTop: 65,
  },

  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 5,
  },

  subtitle: {
    color: "#AAB5C4",
    marginBottom: 20,
  },

  row: {
    width: "85%",
    height: 180,
    marginBottom: 20,
    position: "relative",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
  },

  logoOverlay: {
    position: "absolute",
    left: -25,
    top: -10,
    width: 254,
    height: 170,
    opacity: 1,
    tintColor: "#FFFFFF",
  },

  grid: {
    width: "85%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  card: {
    width: 170,
    height: 180,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 20,
    marginBottom: 20,
    overflow: "hidden",
  },

  selectedCard: {
    borderWidth: 2,
    borderColor: "#fff",
    backgroundColor: "rgba(255,255,255,0.14)",
  },

  cardImage: {
    width: "100%",
    height: "100%",
    borderRadius: 20,
  },

  button: {
    position: "absolute",
    bottom: 40,
    width: "80%",
    backgroundColor: "white",
    paddingVertical: 15,
    borderRadius: 20,
  },

  buttonText: {
    textAlign: "center",
    fontWeight: "600",
    fontSize: 16,
    color: "#000" // Garantindo contraste se necessário
  },
});