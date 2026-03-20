import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function App() {
  const [input, setInput] = useState("");

  const handlePress = (value: string) => {
    if (value === "C") {
      setInput("");
    } else if (value === "=") {
      try {
        const result = eval(input.replace("x", "*"));
        setInput(String(result));
      } catch {
        setInput("Erro");
      }
    } else if (value === "<") {
      setInput(input.slice(0, -1));
    } else {
      setInput(input + value);
    }
  };

  const buttonTexts = [
    ["C", "x^y", "<", "/"],
    ["7", "8", "9", "x"],
    ["4", "5", "6", "-"],
    ["1", "2", "3", "+"],
    ["=", "0", ",", "="],
  ];

  return (
    <View style={styles.container}>
      <View style={styles.display}>
        <Text style={styles.displayText}>{input || "0"}</Text>
      </View>

      <View style={styles.buttonsContainer}>
        {buttonTexts.map((row, i) => (
          <View key={i} style={styles.row}>
            {row.map((buttonText, j) => (
              <TouchableOpacity
                key={j}
                style={styles.button}
                onPress={() => handlePress(buttonText)}
              >
                <Text style={styles.buttonText}>{buttonText}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ddd",
    justifyContent: "center",
  },
  display: {
    height: 120,
    backgroundColor: "grey",
    justifyContent: "center",
    alignItems: "flex-end",
    padding: 20,
    margin: 12,
  },
  displayText: {
    fontSize: 32,
    color: "white",
  },
  buttonsContainer: {
    padding: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  button: {
    flex: 1,
    margin: 5,
    height: 88,
    backgroundColor: "#999",
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    fontSize: 20,
    color: "#000",
    fontWeight: "bold",
  },
});
