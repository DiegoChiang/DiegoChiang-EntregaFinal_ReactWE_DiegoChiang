import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Button,
  StyleSheet,
  Text,
  TextInput,
  View,
  Pressable,
} from "react-native";

interface Datos {
  email: string;
  password: string;
  nickname?: string;
  ocupacion?: string;
  puntos?: number;
  descripcion?: string;
}

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const credenciales: Datos = { email: "123", password: "123" };
  const datosFinales: Datos = {
    email: "123",
    password: "123",
    nickname: "Diego",
    ocupacion: "Ing. de Sistemas",
    puntos: 100,
    descripcion: "Hola soy Diego, tengo las ganas de aprender cualquier curso",
  };

  const manejarEnvio = async () => {
    if (email === credenciales.email && password === credenciales.password) {
      await AsyncStorage.setItem("datosusario", JSON.stringify(datosFinales));
      router.push("/home");
    } else {
      Alert.alert(
        "Datos enviados son erróneos. Por favor, intenta nuevamente."
      );
    }
  };

  return (
    <View style={styles.container}>
      {/* Botón regresar */}
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backButtonText}>Regresar</Text>
      </Pressable>

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        placeholder="Escribe tu correo"
        placeholderTextColor="#777"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <Text style={styles.label}>Contraseña</Text>
      <TextInput
        style={styles.input}
        placeholder="Escribe tu contraseña"
        placeholderTextColor="#777"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoCapitalize="none"
      />

      <Button title="Iniciar sesión" onPress={manejarEnvio} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    padding: 20,
    justifyContent: "center",
  },
  label: {
    color: "#fff",
    marginBottom: 6,
    fontSize: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "#444",
    backgroundColor: "#111",
    color: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 14,
  },
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    backgroundColor: "#111",
    borderWidth: 1,
    borderColor: "#333",
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 12,
    zIndex: 10,
  },
  backButtonText: {
    color: "#fff",
    fontSize: 14,
  },
});
