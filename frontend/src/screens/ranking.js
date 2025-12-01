import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from '@react-navigation/native';

import { getRanking } from "../services/api";

export default function Ranking({ navigation }) {
  const [rankingList, setRankingList] = useState([]);
  const [loading, setLoading] = useState(true);

  const teamImages = {
    redbull: require("../assets/rankingRedbull.png"),
    ferrari: require("../assets/rankingFerrari.png"),
    mercedes: require("../assets/rankingMercedes.png"),
    mclaren: require("../assets/rankingMclaren.png"),
    aston: require("../assets/rankingAston.png"),
  };

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      async function fetchRanking() {
        try {
          const response = await getRanking();
          if (isActive) {
            setRankingList(response.data);
            setLoading(false);
          }
        } catch (error) {
          console.error(error);
          if (isActive) setLoading(false);
          Alert.alert("Erro", "Falha ao carregar ranking.");
        }
      }

      fetchRanking();

      return () => { isActive = false; };
    }, [])
  );

  return (
    <View style={styles.container}>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Ranking</Text>

        {loading ? (
           <View style={{ marginTop: 50 }}>
             <ActivityIndicator size="large" color="#fff" />
           </View>
        ) : (
          <View style={{ marginTop: 10 }}>
            {rankingList.map((item, index) => {
              // Backend retorna: name, points, team, place (opcionalmente adicionado no backend ou fazemos aqui)
              // O server.js que criei antes devolve 'place' como "1° Lugar".
              
              const imageSource = teamImages[item.team] || teamImages['ferrari']; // Fallback
              
              return (
                <TouchableOpacity key={index} style={styles.card}>
                  <Image source={imageSource} style={styles.cardImage} />

                  <View style={styles.textOverlay}>
                    {/* Exibindo a posição dinamicamente */}
                    <Text style={styles.place}>{index + 1}° Lugar</Text>
                    
                    {/* Nome do usuário e Pontos */}
                    <Text style={styles.userName}>{item.name}</Text>
                    <Text style={styles.points}>{item.points} pontos</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* MENU INFERIOR */}
      <View style={styles.menuContainer}>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => navigation.navigate('home')}
        >
          <Ionicons name="home" size={26} color="#fff" />
          <Text style={styles.menuText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => navigation.navigate('class')}
        >
          <Ionicons name="play-circle" size={26} color="#fff" />
          <Text style={styles.menuText}>Aulas</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => {}}
        >
          <Ionicons name="trophy" size={26} color="#fff" />
          <Text style={styles.menuText}>Ranking</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => navigation.navigate('Profile')}
        >
          <Ionicons name="person" size={26} color="#fff" />
          <Text style={styles.menuText}>Perfil</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#051935",
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 110,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 15,
  },

  card: {
    width: "100%",
    height: 140,
    borderRadius: 14,
    overflow: "hidden",
    marginBottom: 20,
    backgroundColor: "#0A1F33",
  },

  cardImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  textOverlay: {
    position: "absolute",
    top: 12,
    left: 12,
  },

  place: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
    letterSpacing: 0.3,
    textShadowColor: "rgba(0, 0, 0, 0.8)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 6,
  },

  userName: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    marginTop: 4,
    textShadowColor: "rgba(0, 0, 0, 0.8)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },

  points: {
    marginTop: 2,
    color: "rgba(255,255,255,0.9)",
    fontSize: 14,
    fontWeight: "500",
    textShadowColor: "rgba(0, 0, 0, 0.8)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },


  menuContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 90,
    backgroundColor: '#072040',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 20,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
  },

  menuItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  menuText: {
    color: '#fff',
    fontSize: 14,
    marginTop: 5,
  },
});