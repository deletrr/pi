import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Platform,
  ActivityIndicator,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';

import { getModules } from '../services/api';

// Mapa para converter string do banco em recurso estático
const assetMap = {
  'courseFerrari.png': require('../assets/courseFerrari.png'),
  'courseMercedes.png': require('../assets/courseMercedes.png'),
  'courseMclaren.png': require('../assets/courseMclaren.png'),
  'courseRedbull.png': require('../assets/courseRedbull.png'),
  'courseAston.png': require('../assets/courseAston.png'),
  'courseTest.png': require('../assets/courseTest.png'),
};

export default function Class({ navigation, route }) {
  const teamParam = route?.params?.team;
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      async function fetchModules() {
        try {
          const response = await getModules();
          if (isActive) {
            setModules(response.data);
            setLoading(false);
          }
        } catch (error) {
          console.error("Erro ao buscar módulos:", error);
          if (isActive) {
            setLoading(false);
            Alert.alert("Erro", "Não foi possível carregar os cursos.");
          }
        }
      }

      fetchModules();

      return () => {
        isActive = false;
      };
    }, [])
  );

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 140 }}>

        <Text style={styles.title}>Módulos do Curso</Text>

        <TextInput
          placeholder="Encontre um módulo..."
          placeholderTextColor="#ccc"
          style={styles.search}
        />

        {loading ? (
          <View style={{ marginTop: 50 }}>
            <ActivityIndicator size="large" color="#fff" />
          </View>
        ) : (
          <View style={{ marginTop: 20 }}>
            {modules.map((item) => {
              // Fallback caso a imagem não exista no mapa
              const imageSource = assetMap[item.image_asset_name] || require('../assets/courseTest.png');
              
              return (
                <TouchableOpacity
  key={item.id}
  style={styles.card}
  activeOpacity={0.8}
  onPress={() => {
      // NAVEGAÇÃO GENÉRICA PARA TODOS OS MÓDULOS
      navigation.navigate('LessonList', { 
        moduleId: item.id, 
        moduleTitle: item.title 
      });
  }}
>
                  <Image source={imageSource} style={styles.cardImage} />
                  <View style={styles.overlay} />
                  {/* Opcional: Mostrar Título se não estiver na imagem */}
                  {/* <Text style={{position:'absolute', color:'white'}}>{item.title}</Text> */}
                </TouchableOpacity>
              );
            })}
          </View>
        )}
      </ScrollView>

      {/* MENU INFERIOR MANTIDO */}
      <View style={styles.menuContainer}>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => navigation.navigate('home', { team: teamParam })}
        >
          <Ionicons name="home" size={26} color="#fff" />
          <Text style={styles.menuText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => {}}
        >
          <Ionicons name="play-circle" size={26} color="#fff" />
          <Text style={styles.menuText}>Aulas</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => navigation.navigate('ranking', { team: teamParam })}
        >
          <Ionicons name="trophy" size={26} color="#fff" />
          <Text style={styles.menuText}>Ranking</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => navigation.navigate('Profile', { team: teamParam })}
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
    backgroundColor: '#051935',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 50 : 30,
  },

  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 10,
  },

  search: {
    width: '100%',
    backgroundColor: '#0A1F33',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 14,
    color: '#fff',
  },

  card: {
    width: '100%',
    height: 150,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 20,
  },

  cardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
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
    borderTopColor: 'rgba(255,255,255,0.08)',
  },

  menuItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  menuText: {
    color: '#fff',
    fontSize: 12,
    marginTop: 4,
  },
});