import { router } from "expo-router";
import { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Pressable, ScrollView, Text, View, StyleSheet, Button, ActivityIndicator } from "react-native";
import { getPosts } from "../../services/api";

export default function Index() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllPosts();
  }, []);

  const getAllPosts = () => {
    getPosts()
      .then((res) => {
        if (res.status === 200) {
          setPosts(res.data);
        } else {
          console.log("error");
        }
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color="#0000ff" />
      </SafeAreaView>
    );
  }

  return (
    // UBAH DARI <View> MENJADI <SafeAreaView> DI SINI
    <SafeAreaView style={styles.container}>
      
      {/* Tombol Add New Post (Tugas 1) */}
      <View style={{ padding: 10 }}>
        <Button title="Add New Post" onPress={() => router.push("/addPost")} />
      </View>

      <ScrollView>
        {posts.map((post) => (
          <Pressable
            key={post.id}
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: "/postDetail",
                params: {
                  id: post.id,
                  userId: post.userId,
                },
              })
            }
          >
            <Text style={styles.bold}>Post Number: {post.id}</Text>
            <Text style={styles.bold}>Title: {post.title}</Text>
            <Text>Body: {post.body}</Text>
          </Pressable>
        ))}
      </ScrollView>
      
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  center: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff" },
  card: { padding: 10, borderWidth: 1, margin: 5, borderRadius: 5, borderColor: "#ccc" },
  bold: { fontWeight: "bold", marginBottom: 4 },
});