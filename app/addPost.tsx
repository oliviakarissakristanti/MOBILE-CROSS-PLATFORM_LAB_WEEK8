import { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";
import { router } from "expo-router";
import { postData } from "../services/api";

export default function AddPost() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const handleSubmit = () => {
    if (!title || !body) {
      Alert.alert("Error", "Title dan Body tidak boleh kosong!");
      return;
    }

    const newData = {
      title: title,
      body: body,
      userId: 1, // Kita hardcode userId karena tidak ada sistem login
    };

    postData(newData)
      .then((res) => {
        if (res.status === 201) { // 201 Created
          Alert.alert("Success", "Post berhasil ditambahkan!");
          console.log("Response POST:", res.data);
          router.back(); // Kembali ke halaman index
        }
      })
      .catch((err) => {
        console.log(err);
        Alert.alert("Error", "Gagal menambahkan post");
      });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Title:</Text>
      <TextInput
        style={styles.input}
        placeholder="Masukkan judul post"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Body:</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Masukkan isi post"
        value={body}
        onChangeText={setBody}
        multiline
        numberOfLines={4}
      />

      <View style={styles.buttonContainer}>
        <Button title="Submit" onPress={handleSubmit} color="green" />
        <View style={{ width: 10 }} />
        <Button title="Cancel" onPress={() => router.back()} color="red" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  label: { fontSize: 16, fontWeight: "bold", marginBottom: 5 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, marginBottom: 15, borderRadius: 5 },
  textArea: { height: 100, textAlignVertical: "top" },
  buttonContainer: { flexDirection: "row", justifyContent: "center", marginTop: 10 },
});