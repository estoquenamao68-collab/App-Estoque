import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    Alert,
    Image,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAuth } from "@/auth-context";
import { styles } from "./_styles";

export default function LoginScreen() {
  const router = useRouter();
  const { user, loading, signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (!loading && user) {
      router.replace("/(tabs)/HomeScreen");
    }
  }, [loading, user, router]);

  const handleLogin = async () => {
    try {
      await signIn(email.trim(), password);
      router.replace("/(tabs)/HomeScreen");
    } catch (error) {
      Alert.alert("Erro", (error as Error).message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Image
          source={require("../../../assets/images/novalogo.png")}
          style={styles.logo}
        />
        <Text style={styles.title}>Login</Text>
        <Text style={styles.subtitle}>Acesse o sistema de estoque</Text>
      </View>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#999"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          style={styles.input}
          placeholder="Senha"
          placeholderTextColor="#999"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push("/(auth)/Esqueci-SenhaScreen")}
        >
          <Text style={styles.linkText}>Esqueci a senha</Text>
        </TouchableOpacity>

        <View style={styles.footerRow}>
          <Text style={styles.footerText}>Ainda não tem conta?</Text>
          <TouchableOpacity
            onPress={() => router.push("/(auth)/Novo-CadastroScreen")}
          >
            <Text style={styles.footerLink}>Cadastrar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
