import { Stack } from "expo-router";

export default function AuthLayout() {
  return (
    <Stack>
      <Stack.Screen name="LoginScreen/index" options={{ headerShown: false }} />
      <Stack.Screen
        name="Novo-CadastroScreen/index"
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Esqueci-SenhaScreen/index"
        options={{ headerShown: false }}
      />
    </Stack>
  );
}
