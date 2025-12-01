import React, { useState, useEffect } from "react";
import {
  View, Text, TouchableOpacity, Image, FlatList, StyleSheet, SafeAreaView, ActivityIndicator, Alert, Linking
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { getLessonsByModule } from "../services/api";

const assetMap = {
  'class1.png': require('../assets/class1.png'),
  'class2.png': require('../assets/class2.png'),
  'class3.png': require('../assets/class3.png'),
  'class4.png': require('../assets/class4.png'),
  'class5.png': require('../assets/class5.png'),
  'class6.png': require('../assets/class6.png'),
};

export default function LessonList({ navigation, route }) {
  const { moduleId, moduleTitle } = route.params;
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLessons() {
      try {
        const response = await getLessonsByModule(moduleId);
        setLessons(response.data);
      } catch (error) {
        Alert.alert("Erro", "Não foi possível carregar as aulas.");
      } finally {
        setLoading(false);
      }
    }
    fetchLessons();
  }, [moduleId]);

  const openVideo = (url) => {
    if (url) {
      Linking.openURL(url).catch(() => Alert.alert("Erro", "Não foi possível abrir o vídeo."));
    } else {
      Alert.alert("Aviso", "Vídeo indisponível.");
    }
  };

  const renderItem = ({ item }) => {
    const thumbSource = assetMap[item.thumbnail_asset_name] || require('../assets/class1.png');

    return (
      <View style={styles.card}>
        {/* Clique na imagem/texto vai para o exercício */}
        <TouchableOpacity 
          style={styles.cardContent}
          onPress={() => navigation.navigate("Exercise", { lessonId: item.id })}
        >
          <Image source={thumbSource} style={styles.thumb} />
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardTime}>{item.duration} min</Text>
          </View>
        </TouchableOpacity>

        {/* Botão para assistir vídeo no YouTube */}
        <TouchableOpacity 
          style={styles.playButton}
          onPress={() => openVideo(item.video_url)}
        >
          <Ionicons name="logo-youtube" size={28} color="#FF0000" />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={32} color="#fff" />
        </TouchableOpacity>
        <Image source={require("../assets/logoRio.png")} style={styles.logoRio} />
      </View>

      <Text style={styles.title}>{moduleTitle}</Text>
      <Image source={require("../assets/class1.png")} style={styles.banner} />

      {loading ? (
        <ActivityIndicator size="large" color="#fff" style={{marginTop: 50}} />
      ) : (
        <FlatList
          data={lessons}
          renderItem={renderItem}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={{ paddingBottom: 160 }}
          ListEmptyComponent={<Text style={{color:'#fff', textAlign:'center', marginTop:20}}>Nenhuma aula encontrada.</Text>}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#021C2A", paddingHorizontal: 20 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 18, marginBottom: 18 },
  logoRio: { width: 45, height: 45, resizeMode: "contain" },
  title: { color: "#fff", fontSize: 26, fontWeight: "700", marginBottom: 20 },
  banner: { width: "100%", height: 165, borderRadius: 14, resizeMode: "cover", marginBottom: 22 },
  card: { flexDirection: "row", backgroundColor: "#082636", borderRadius: 12, padding: 10, marginBottom: 14, alignItems: "center", justifyContent: 'space-between' },
  cardContent: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  thumb: { width: 95, height: 70, borderRadius: 8, marginRight: 14 },
  cardTitle: { color: "#fff", fontSize: 16, fontWeight: "700", marginBottom: 3 },
  cardTime: { color: "#9FB3C6", fontSize: 13 },
  playButton: { padding: 10, marginLeft: 5 }
});