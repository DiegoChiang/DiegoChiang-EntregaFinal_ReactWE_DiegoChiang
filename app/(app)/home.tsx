import { Colors } from "@/constants/theme";
import { router } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Home() {
  const handleBack = () => {
    if (router.canGoBack?.()) router.back();
    else router.replace("/landing");
  };

  const goToCalculator = () => router.push("/calculator");
  const goToPresentation = () => router.push("/presentation");

  return (
    <View style={styles.container}>
      {/* Botón regresar */}
      <Pressable style={styles.backButton} onPress={handleBack}>
        <Text style={styles.backButtonText}>Regresar</Text>
      </Pressable>

      <Text style={styles.title}>Bienvenido al Home!!!</Text>
      <Text style={styles.description}>Elige a dónde quieres ir:</Text>

      <Pressable style={styles.buttomOptions} onPress={goToCalculator}>
        <Text style={styles.optionText}>Ir a calculadora</Text>
      </Pressable>

      <Pressable style={styles.buttomOptions} onPress={goToPresentation}>
        <Text style={styles.optionText}>Ir a mi presentación</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
    color: Colors.textPrimary,
  },
  description: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: "center",
  },

  buttom: {
    position: "absolute",
    top: 40,
    backgroundColor: "#000",
    borderRadius: 50,
    padding: 10,
    elevation: 5,
  },
  buttomleft: { left: 20 },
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

  buttomOptions: {
    backgroundColor: "#9abac3",
    padding: 15,
    borderRadius: 6,
    elevation: 2,
    marginLeft: "auto",
    marginRight: "auto",
    marginTop: 30,
    minWidth: 220,
    alignItems: "center",
  },
  optionText: { color: "#000", fontSize: 16, fontWeight: "600" },
});
