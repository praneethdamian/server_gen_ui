import { View, Text, ScrollView, ActivityIndicator, StyleSheet, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useState, useEffect } from "react";
import { ScreenRenderer } from "../components/ScreenRenderer";
import type { ScreenLayout } from "@sdui/schema";

// Use localhost for web, and IP address for native devices
const API_BASE_URL = Platform.OS === "web" 
  ? "http://localhost:4000/api"
  : "http://192.168.0.207:4000/api"; // Change this IP to your computer's local IP for testing on physical devices

export default function Index() {
  const [screenData, setScreenData] = useState<ScreenLayout | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchScreen();
  }, []);

  const fetchScreen = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch the "home" screen from the API
      const response = await fetch(`${API_BASE_URL}/screens/home`);

      if (!response.ok) {
        throw new Error("Failed to fetch screen");
      }

      const result = await response.json();

      if (result.success && result.data) {
        setScreenData(result.data);
      } else {
        throw new Error(result.error || "Invalid response");
      }
    } catch (err) {
      console.error("Error fetching screen:", err);
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text style={styles.loadingText}>Loading screen...</Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>Error</Text>
          <Text style={styles.errorText}>{error}</Text>
          <Text style={styles.errorHint}>
            Make sure the backend is running on http://localhost:4000
          </Text>
        </View>
        <StatusBar style="auto" />
      </SafeAreaView>
    );
  }

  if (!screenData) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.emptyText}>No screen data available</Text>
        <StatusBar style="auto" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <ScreenRenderer layout={screenData} />
      </ScrollView>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },
  scrollView: {
    flex: 1,
    width: "100%",
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: "#666",
  },
  errorContainer: {
    padding: 20,
    alignItems: "center",
  },
  errorTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#EF4444",
    marginBottom: 8,
  },
  errorText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 8,
  },
  errorHint: {
    fontSize: 14,
    color: "#999",
    textAlign: "center",
    fontStyle: "italic",
  },
  emptyText: {
    fontSize: 16,
    color: "#666",
  },
});
