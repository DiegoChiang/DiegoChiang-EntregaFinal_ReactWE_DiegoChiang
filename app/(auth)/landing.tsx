import { router } from "expo-router";
import { StyleSheet, Text, View, Image, Pressable } from "react-native";

export default function Landing() {
  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJLz54lvOyR7oPH1uQ2ZxuSzDyHuKk0OuExQ&s",
        }}
        style={styles.logo}
      />
      <Text style={styles.title}> Bienvenido a nuestra App Educativa</Text>
      <Text style={styles.subtitle}>
        Ingresa tus credenciales de alumnos para poder disfrutar de nuestros
        beneficios
      </Text>
      <Pressable style={styles.button} onPress={() => router.push("/login")}>
        <Text style={styles.buttonText}>IR A LOGIN</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
    padding: 30,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 40,
  },
  title: {
    color: "#f1f1f1",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    color: "#f1f1f1",
    fontSize: 15,
    textAlign: "center",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 8,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});
