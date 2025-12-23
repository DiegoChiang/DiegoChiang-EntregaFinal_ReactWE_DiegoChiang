import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface Datos {
  email: string;
  password: string;
  nickname?: string;
  ocupacion?: string;
  puntos?: number;
  descripcion?: string;
}

export default function Presentation() {
  const [misdatos, setMisdatos] = useState<Datos | null>(null);

  useEffect(() => {
    const fetchDatos = async () => {
      try {
        const datos = await AsyncStorage.getItem("datosusario");
        if (datos) setMisdatos(JSON.parse(datos));
      } catch (error) {
        console.error("Error al leer AsyncStorage:", error);
      }
    };

    fetchDatos();
  }, []);

  return (
    <View style={styles.container}>
      {/* Botón regresar */}
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backButtonText}>Regresar</Text>
      </Pressable>

      <Text style={styles.title}>Presentación</Text>

      {misdatos ? (
        <View style={styles.card}>
          <Text style={styles.text}>Email: {misdatos.email}</Text>
          <Text style={styles.text}>Nickname: {misdatos.nickname ?? "-"}</Text>
          <Text style={styles.text}>
            Ocupación: {misdatos.ocupacion ?? "-"}
          </Text>
          <Text style={styles.text}>Puntos: {misdatos.puntos ?? 0}</Text>
          <Text style={styles.text}>
            Descripción: {misdatos.descripcion ?? "-"}
          </Text>
        </View>
      ) : (
        <Text style={styles.textMuted}>No hay datos disponibles</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#000",
    justifyContent: "center",
  },
  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 16,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#111",
    borderWidth: 1,
    borderColor: "#333",
    borderRadius: 14,
    padding: 16,
  },
  text: {
    color: "#fff",
    marginBottom: 10,
  },
  textMuted: {
    color: "#aaa",
    textAlign: "center",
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
