import { Ionicons } from "@expo/vector-icons";
import { Tabs, useRouter } from "expo-router";
import React, { useEffect } from "react";

import { useAuth } from "@/auth-context";
import { HapticTab } from "@/components/haptic-tab";
import { Colors } from "@/constants/theme";
import { ProductProvider } from "@/contexts/product-context";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/(auth)/LoginScreen/index");
    }
  }, [loading, user, router]);

  if (loading || !user) {
    return null;
  }

  return (
    <ProductProvider>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
          headerShown: false,
          tabBarButton: HapticTab,
        }}
      >
        <Tabs.Screen
          name="HomeScreen/index"
          options={{
            title: "Início",
            tabBarIcon: ({ color }) => (
              <Ionicons name="home" size={24} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="DashboardScreen/index"
          options={{
            title: "Dashboard",
            tabBarIcon: ({ color }) => (
              <Ionicons name="speedometer" size={24} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="ProdutosScreen/index"
          options={{
            title: "Produtos",
            tabBarIcon: ({ color }) => (
              <Ionicons name="list-circle" size={24} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="EntradasScreen/index"
          options={{
            title: "Entrada/Saídas",
            tabBarIcon: ({ color }) => (
              <Ionicons name="swap-horizontal" size={24} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="CadastroScreen/index"
          options={{
            title: "Cadastrar",
            tabBarIcon: ({ color }) => (
              <Ionicons name="add-circle" size={24} color={color} />
            ),
          }}
        />
      </Tabs>
    </ProductProvider>
  );
}
