import React, { useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useProducts } from "@/contexts/product-context";
import { styles } from "./_styles";

export default function EntriesScreen() {
  const { registerMovement } = useProducts();
  const [productName, setProductName] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"entrada" | "saida">("entrada");

  const registerMovementHandler = async () => {
    const quantity = Number(amount);
    if (!productName.trim() || quantity <= 0) {
      Alert.alert(
        "Erro",
        "Preencha o nome do produto e a quantidade corretamente.",
      );
      return;
    }

    const success = await registerMovement(productName, quantity, type);

    if (!success) {
      Alert.alert(
        "Erro",
        "Produto não encontrado ou quantidade inválida para saída.",
      );
      return;
    }

    Alert.alert(
      "Notificação",
      `${type === "entrada" ? "Entrada" : "Saída"} registrada: ${quantity}x ${productName.trim()}`,
    );
    setProductName("");
    setAmount("");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Entradas e Saídas</Text>
        <Text style={styles.subtitle}>Registre movimentações do estoque</Text>
      </View>

      <View style={styles.form}>
        <View style={styles.typeRow}>
          <TouchableOpacity
            style={[styles.typeButton, styles.typeButtonEntrada]}
            onPress={() => {
              setType("entrada");
              Alert.alert("Info", "Esta cadastrando entrada de produtos");
            }}
          >
            <Text style={styles.typeButtonText}>Entrada</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.typeButton, styles.typeButtonSaida]}
            onPress={() => {
              setType("saida");
              Alert.alert("Info", "Esta cadastrando saída de produtos");
            }}
          >
            <Text style={styles.typeButtonText}>Saída</Text>
          </TouchableOpacity>
        </View>

        <TextInput
          style={styles.input}
          placeholder="Nome do produto"
          placeholderTextColor="#666"
          value={productName}
          onChangeText={setProductName}
        />
        <TextInput
          style={styles.input}
          placeholder="Quantidade"
          placeholderTextColor="#666"
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={registerMovementHandler}
        >
          <Text style={styles.buttonText}>Registrar</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>
          As movimentações são registradas localmente.{"\n"}
          Para persistência completa, considere integrar com um backend.
        </Text>
      </View>
    </SafeAreaView>
  );
}
