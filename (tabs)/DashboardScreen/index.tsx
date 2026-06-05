import React from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useProducts } from "@/contexts/product-context";
import { styles } from "./_styles";

export default function DashboardScreen() {
  const { products } = useProducts();
  const totalProducts = products.length;
  const totalQuantity = products.reduce(
    (sum, product) => sum + product.quantity,
    0,
  );
  const totalValue = products.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0,
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Dashboard</Text>
        <Text style={styles.subtitle}>Visão geral do sistema de estoque</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Resumo do estoque</Text>
          <Text style={styles.cardText}>
            Produtos cadastrados: {totalProducts}
          </Text>
          <Text style={styles.cardText}>
            Quantidade total em estoque: {totalQuantity}
          </Text>
          <Text style={styles.cardText}>
            Valor total estimado: R$ {totalValue.toFixed(2)}
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Atualizações automáticas</Text>
          <Text style={styles.cardText}>
            A aba Produtos reflete a quantidade atual de cada item.{"\n"}A aba
            Entrada/Saída atualiza o estoque imediatamente.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
