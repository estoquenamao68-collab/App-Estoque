import { useRouter } from "expo-router";
import {
    SafeAreaView,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { useAuth } from "@/auth-context";
import { LogoComponent } from "@/components/logo";
import { useProducts } from "@/contexts/product-context";
import { styles } from "./_styles";

export default function HomeScreen() {
  const router = useRouter();
  const { user, signOut } = useAuth();
  const { products, entriesCount, exitsCount } = useProducts();

  const totalProducts = products.length;

  const handleLogout = async () => {
    await signOut();
    router.replace("/(auth)/LoginScreen/index");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.greeting}>
              Olá, {user?.name ?? "Administrador"}!
            </Text>
            <Text style={styles.subGreeting}>Bem-vindo ao Estoque Na Mão</Text>
          </View>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutText}>Sair</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.logoContainer}>
          <View style={styles.logoPlaceholder}>
            <LogoComponent />
          </View>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{totalProducts}</Text>
            <Text style={styles.statLabel}>Produtos</Text>
          </View>
          <View style={[styles.statCard, styles.statCardSecondary]}>
            <Text style={styles.statValue}>{entriesCount}</Text>
            <Text style={styles.statLabel}>Entradas</Text>
          </View>
          <View style={[styles.statCard, styles.statCardTertiary]}>
            <Text style={styles.statValue}>{exitsCount}</Text>
            <Text style={styles.statLabel}>Saídas</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Ações rápidas</Text>
        <View style={styles.actionsGrid}>
          <TouchableOpacity
            onPress={() => router.push("ProdutosScreen")}
            style={styles.actionCard}
          >
            <Text style={styles.actionTitle}>Produtos</Text>
            <Text style={styles.actionSub}>Gerenciar catálogo</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => router.push("EntradasScreen")}
            style={styles.actionCard}
          >
            <Text style={styles.actionTitle}>Entradas</Text>
            <Text style={styles.actionSub}>Registrar estoque</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => router.push("DashboardScreen")}
            style={styles.actionCard}
          >
            <Text style={styles.actionTitle}>Relatórios</Text>
            <Text style={styles.actionSub}>Ver desempenho</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => router.push("CadastroScreen")}
            style={styles.actionCard}
          >
            <Text style={styles.actionTitle}>Cadastrar</Text>
            <Text style={styles.actionSub}>Novo produto</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionSmall}>
          Use o menu inferior ou os cards para navegar.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
