import React from 'react';
import { useFonts } from 'expo-font';
import {
  View,
  Text,
  Image,
  Dimensions,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Carrossel({ navigation }) {
  const slides = [
    {
      image: require('../assets/slide1.png'),
      title: 'Boas-Vindas',
      text: 'Bem-vindo ao Matemática Rio: MathLeague!\nPrepare-se para acelerar no aprendizado.\nAqui, cada acerto te aproxima do pódio!',
    },
    {
      image: require('../assets/slide2.png'),
      title: 'Escolha sua equipe',
      text: 'Entre para uma das cinco equipes e represente suas cores correndo em busca da liderança \nno ranking.',
    },
    {
      image: require('../assets/slide3.png'),
      title: 'Assista, pratique e aprenda',
      text: 'Domine as pistas da Matemática!\nA cada aula e exercício, você ganha força para \nultrapasssar limites e conquisar o pódio.',
    },
    {
      image: require('../assets/slide4.png'),
      title: 'Colabore e evolua',
      text: 'Trabalho em equipe leva você mais longe! \nTire dúvidas, compartilhe estratégias e suba no \nranking com seus companheiros de equipe.',
    },
    {
      image: require('../assets/slide5.png'),
      title: 'Rumo ao pódio',
      text: 'Cada ponto conta, cada vitória importa! \nAcumule pontos, conquiste medalhas e prove \nque você é o campeão do MathLeague!',
      last: true,
    },
  ];

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}>
        {slides.map((item, index) => (
          <View key={index} style={styles.page}>
            <Image
              source={item.image}
              style={styles.fullImage}
              resizeMode="cover"
            />

            <View style={styles.textBox}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.description}>{item.text}</Text>
            </View>

            {item.last && (
              <TouchableOpacity
                style={styles.buttonAbsolute}
                onPress={() => navigation.navigate('Team')}>
                <Text style={styles.buttonText}>Começar</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  page: {
    width,
    height,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  fullImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },

  textBox: {
    width: '85%',
    alignItems: 'center',
    marginBottom: 142,
  },

  title: {
    fontSize: 25,
    color: '#FFFFFF',
    textAlign: 'center',
    fontFamily: 'Exo2-SemiBold',
    marginBottom: 12,
  },

  description: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 22,
    fontFamily: 'TitilliumWeb-Regular',
  },

  buttonAbsolute: {
    position: 'absolute',
    bottom: 30,
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 100,
    alignSelf: 'center',
  },

  buttonText: {
    color: '#000',
    fontSize: 18,
    fontFamily: 'TitilliumWeb-Regular',
    fontWeight: 'bold',
  },
});
