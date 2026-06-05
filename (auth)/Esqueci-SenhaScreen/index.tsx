import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAuth } from "@/auth-context";
import { styles } from "./_styles";

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState("");

  const handleReset = async () => {
    if (!email.trim()) {
      Alert.alert("Erro", "Digite o email cadastrado.");
      return;
    }

    try {
      const password = await resetPassword(email.trim());
      Alert.alert("Senha recuperada", `Sua senha é: ${password}`);
      router.replace("/(auth)/LoginScreen");
    } catch (error) {
      Alert.alert("Erro", (error as Error).message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Esqueci a Senha</Text>
        <Text style={styles.subtitle}>Recupere sua senha de acesso</Text>
      </View>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Email cadastrado"
          placeholderTextColor="#999"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TouchableOpacity style={styles.button} onPress={handleReset}>
          <Text style={styles.buttonText}>Recuperar senha</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/(auth)/LoginScreen")}>
          <Text style={styles.linkText}>Voltar ao login</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
