 
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

export default function App() {
  const [faultCategory, setFaultCategory] = useState("");
  const [faultCode, setFaultCode] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const predictCost = async () => {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("http://192.168.43.47:8000/predict1", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          FaultCategory: faultCategory,
          FaultCode: faultCode,
        }),
      });

      if (!response.ok) {
        throw new Error("Server error");
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError("Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Fault Cost Predictor</Text>

      <TextInput
        style={styles.input}
        placeholder="Fault Category (e.g. Engine)"
        value={faultCategory}
        onChangeText={setFaultCategory}
      />

      <TextInput
        style={styles.input}
        placeholder="Fault Code (e.g. ENG-102)"
        value={faultCode}
        onChangeText={setFaultCode}
      />

      <TouchableOpacity style={styles.button} onPress={predictCost}>
        <Text style={styles.buttonText}>Predict Cost</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" />}

      {error !== "" && <Text style={styles.error}>{error}</Text>}

      {result && (
  <Text style={styles.result}>
    Predicted Cost: {JSON.stringify(result.price_range)}
  </Text>
)}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#ffffff",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#cccccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
  },
  button: {
    backgroundColor: "#0066cc",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 16,
  },
  error: {
    color: "red",
    marginTop: 10,
    textAlign: "center",
  },
  result: {
    marginTop: 15,
    fontSize: 16,
    textAlign: "center",
  },
});