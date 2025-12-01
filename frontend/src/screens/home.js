import React, { useState, useCallback } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native'; 
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';

import { getUserProfile } from '../services/api';

export default function Home({ navigation }) {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState({
    name: '',
    points: 0,
    team: 'ferrari', // valor padrão para evitar erro no require inicial
    avatar: null
  });

  const teamCards = {
    redbull: require('../assets/rankingRedbull.png'),
    ferrari: require('../assets/rankingFerrari.png'),
    mercedes: require('../assets/rankingMercedes.png'),
    mclaren: require('../assets/rankingMclaren.png'),
    aston: require('../assets/rankingAston.png'),
  };

  // Busca os dados sempre que a tela ganha foco
  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      async function fetchProfile() {
        try {
          const response = await getUserProfile();
          if (isActive) {
            setUser(response.data);
            setLoading(false);
          }
        } catch (error) {
          console.error("Erro ao buscar perfil:", error);
          setLoading(false);
        }
      }

      fetchProfile();

      return () => {
        isActive = false;
      };
    }, [])
  );

  // Garante que a chave do time exista no objeto, senão usa um fallback
  const teamImageSource = teamCards[user.team] || teamCards['ferrari'];

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      
      <View style={styles.profileRow}>
        {/* Se tiver avatar vindo do banco, poderia usar { uri: user.avatar } */}
        <Image
          source={require('../assets/profile.png')}
          style={styles.avatar}
        />

        <View>
          <Text style={styles.smallText}>Acelere no conhecimento,</Text>
          {/* Nome dinâmico */}
          <Text style={styles.name}>{user.name}</Text>
        </View>

        <Image
          source={require('../assets/logoRio.png')}
          style={styles.logoRio}
        />
      </View>

      <Text style={styles.sectionTitle}>Sua equipe</Text>
      
      {/* Imagem do time dinâmica */}
      <Image
        source={teamImageSource}
        style={styles.teamCard}
        resizeMode="cover"
      />

      <Text style={styles.sectionTitle}>Pontos</Text>
      <View style={styles.pointsCard}>
        <Image source={require('../assets/logo.png')} style={styles.logo} />
        {/* Pontos dinâmicos */}
        <Text style={styles.points}>{user.points}</Text>
      </View>

      <Text style={styles.sectionTitle}>Continue de onde parou</Text>
      <TouchableOpacity onPress={() => navigation.navigate('BasicMath')}>
        <Image
          source={require('../assets/courseFerrari.png')}
          style={styles.courseCard}
          resizeMode="cover"
        />
      </TouchableOpacity>

      <View style={styles.menuContainer}>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => {}} // Já estamos na Home
        >
          <Ionicons name="home" size={26} color="#fff" />
          <Text style={styles.menuText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => navigation.navigate('class', { team: user.team })}
        >
          <Ionicons name="play-circle" size={26} color="#fff" />
          <Text style={styles.menuText}>Aulas</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => navigation.navigate('ranking')}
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
    backgroundColor: '#051935',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 110,
  },

  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 25,
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 50,
  },

  smallText: {
    color: '#AAB5C4',
    fontSize: 12,
  },

  name: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

  logoRio: {
    width: 45,
    height: 45,
  },

  sectionTitle: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 19,
    marginTop: 15,
    marginBottom: 10,
  },

  teamCard: {
    width: "100%",
    height: 170,
    borderRadius: 18,
    alignSelf: 'center',
  },

  pointsCard: {
    width: "100%",
    height: 170,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    alignSelf: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)', // leve fundo para destacar
    borderRadius: 18,
  },

  logo: {
    position: 'absolute',
    width: '80%',
    height: '80%',
    opacity: 0.1, // reduzido para não brigar com o texto
    resizeMode: 'contain'
  },

  points: {
    color: '#fff',
    fontSize: 52,
    fontWeight: 'bold',
    zIndex: 1,
  },

  courseCard: {
    width: "100%",
    height: 170,
    borderRadius: 18,
    alignSelf: 'center',
    marginTop: 10,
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