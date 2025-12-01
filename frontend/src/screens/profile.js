import React, { useState, useEffect } from "react";
import { 
  View, 
  Text, 
  Image, 
  StyleSheet, 
  TouchableOpacity, 
  TextInput, 
  ScrollView, 
  Alert,
  ActivityIndicator
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { getUserProfile, updateUserProfile } from "../services/api";

export default function Perfil({ navigation }) {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Estados dos formulários
  // Nota: O backend atual suporta 'name' e 'email'.
  // Os outros campos são visuais até que o backend seja atualizado.
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  
  // Campos extras (mock para UI)
  const [lastName, setLastName] = useState("");
  const [nickname, setNickname] = useState("");
  const [gender, setGender] = useState("");
  const [phone, setPhone] = useState("");
  const [cpf, setCpf] = useState("");
  const [birthDate, setBirthDate] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        const response = await getUserProfile();
        const userData = response.data;
        
        setName(userData.name || "");
        setEmail(userData.email || "");
        // Preenchendo campos fictícios ou parciais se existissem
        setNickname(userData.name || ""); 
      } catch (error) {
        Alert.alert("Erro", "Não foi possível carregar os dados do perfil.");
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  async function handleSave() {
    setSaving(true);
    try {
      // Envia apenas o que o backend espera. 
      // Se atualizar o backend para receber CPF/Tel, adicione aqui.
      await updateUserProfile({
        name,
        email
      });
      Alert.alert("Sucesso", "Dados atualizados com sucesso!");
    } catch (error) {
      Alert.alert("Erro", "Falha ao atualizar perfil.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity>
          <Ionicons name="share-social-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <Image
        source={require("../assets/logo.png")}
        style={styles.backgroundLogo}
        resizeMode="contain"
      />

      <View style={styles.profileContainer}>
        <Image
          source={require("../assets/profile.png")} 
          style={styles.profileImage}
        />

        {/* EDITAR FOTO */}
        <TouchableOpacity style={styles.editPhoto}>
          <Ionicons name="camera" size={16} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.profileName}>{name}</Text>
      </View>

      <View style={styles.formContainer}>

        <View style={styles.fieldColumn}>
          <Text style={styles.label}>Nome*</Text>
          <TextInput 
            style={styles.input} 
            value={name}
            onChangeText={setName}
          />
        </View>

        <View style={styles.fieldColumn}>
          <Text style={styles.label}>Sobrenome</Text>
          <TextInput 
            style={styles.input} 
            value={lastName}
            onChangeText={setLastName}
            placeholder="Opcional"
            placeholderTextColor="#555"
          />
        </View>

        <View style={styles.fieldColumn}>
          <Text style={styles.label}>Nickname</Text>
          <TextInput 
            style={styles.input} 
            value={nickname}
            onChangeText={setNickname}
          />
        </View>

        <View style={styles.fieldColumn}>
          <Text style={styles.label}>Gênero</Text>
          <TextInput 
            style={styles.input} 
            value={gender}
            onChangeText={setGender}
          />
        </View>

        <View style={styles.fullWidth}>
          <Text style={styles.label}>E-mail*</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.fieldColumn}>
          <Text style={styles.label}>Senha</Text>
          <TouchableOpacity style={styles.changeButton}>
            <Text style={styles.changeText}>Alterar</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.fieldColumn}>
          <Text style={styles.label}>Celular</Text>
          <TextInput 
            style={styles.input} 
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.fieldColumn}>
          <Text style={styles.label}>CPF</Text>
          <TextInput 
            style={styles.input} 
            value={cpf}
            onChangeText={setCpf}
            keyboardType="numeric"
          />
        </View>

        <View style={styles.fieldColumn}>
          <Text style={styles.label}>Data de Nascimento</Text>
          <TextInput 
            style={styles.input} 
            value={birthDate}
            onChangeText={setBirthDate}
          />
        </View>
      </View>

      <TouchableOpacity 
        style={[styles.editProfileButton, saving && { opacity: 0.7 }]} 
        onPress={handleSave}
        disabled={saving}
      >
        {saving ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.editProfileText}>Salvar alterações</Text>
        )}
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#03172b",
    paddingTop: 50,
    paddingHorizontal: 25,
  },

  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },

  backgroundLogo: {
    position: "absolute",
    top: 0,
    width: 280,
    height: 280,
    opacity: 1,
    alignSelf: "center",
  },

  profileContainer: {
    alignItems: "center",
    marginTop: 10,
    marginBottom: 30,
  },

  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 80,
    borderWidth: 3,
    borderColor: "#fff",
  },

  editPhoto: {
    position: "absolute",
    bottom: 10,
    right: 105,
    backgroundColor: "#3a8fff",
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#03172b",
  },

  profileName: {
    color: "#fff",
    fontSize: 22,
    marginTop: 12,
    fontWeight: "bold",
  },

  formContainer: {
    flexWrap: "wrap",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },

  fieldColumn: {
    width: "48%",
    marginBottom: 20,
  },

  fullWidth: {
    width: "100%",
    marginBottom: 20,
  },

  label: {
    color: "#AAB5C4",
    fontSize: 13,
    marginBottom: 5,
  },

  input: {
    color: "#fff",
    fontSize: 15,
    borderBottomWidth: 1,
    borderColor: "#2e3c4d",
    paddingVertical: 6,
  },

  changeButton: {
    width: 80,
    height: 32,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#fff",
    borderRadius: 20,
    marginTop: 5,
  },

  changeText: {
    color: "#fff",
    fontSize: 13,
  },

  editProfileButton: {
    marginTop: 30,
    alignSelf: "center",
    borderWidth: 1,
    borderColor: "#fff",
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 35,
    minWidth: 180,
    alignItems: 'center'
  },

  editProfileText: {
    color: "#fff",
    fontSize: 16,
  },
});