import React from "react";
import { Stack, Link } from "expo-router";
import { ThemeProvider } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { Text } from "react-native";
import { ThemeProviderApp, useAppTheme } from "../utils/theme";

function Navigator() {
  const { theme, isDark } = useAppTheme();

  return (
    <ThemeProvider value={theme}>
      <StatusBar style={isDark ? "light" : "dark"} />
      <Stack
        screenOptions={{
          headerTitleAlign: "center",
          headerShadowVisible: false,
          headerStyle: { backgroundColor: theme.colors.card },
          headerTintColor: theme.colors.text,
          headerTitleStyle: { fontSize: 16, fontWeight: "700" },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: "To-Do List",
            headerRight: () => (
              <Link href="/theme" style={{ paddingHorizontal: 12 }}>
                <Text style={{ color: theme.colors.text }}>Theme</Text>
              </Link>
            ),
          }}
        />
        <Stack.Screen name="theme" options={{ title: "Theme", presentation: "modal" }} />
      </Stack>
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <ThemeProviderApp>
      <Navigator />
    </ThemeProviderApp>
  );
}
