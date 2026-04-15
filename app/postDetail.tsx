import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { getPostComments, getPostDetail, getUserDetail } from "../services/api";

export default function PostDetail() {
  const { id, userId } = useLocalSearchParams<{ id: string; userId: string }>();

  const [user, setUser] = useState<any>(null);
  const [post, setPost] = useState<any>(null);
  const [comments, setComments] = useState<any[]>([]); // State untuk TUGAS 2
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id && userId) {
      fetchData();
    }
  }, [id, userId]);

  const fetchData = async () => {
    try {
      // Menggunakan Promise.all agar fetch berjalan bersamaan & lebih cepat
      const [postRes, userRes, commentsRes] = await Promise.all([
        getPostDetail(Number(id)),
        getUserDetail(Number(userId)),
        getPostComments(Number(id)),
      ]);

      if (postRes.status === 200) setPost(postRes.data);
      if (userRes.status === 200) setUser(userRes.data);
      if (commentsRes.status === 200) setComments(commentsRes.data);
    } catch (error) {
      console.log("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{post?.title}</Text>
        <Text style={styles.body}>{post?.body}</Text>

        <View style={styles.divider} />

        <Text style={styles.subtitle}>Post Created By</Text>
        <Text>Name: {user?.name}</Text>
        <Text>Email: {user?.email}</Text>
      </View>

      {/* Bagian Komentar (Tugas 2) */}
      <Text style={styles.commentHeader}>Comments ({comments.length})</Text>
      {comments.map((comment) => (
        <View key={comment.id} style={styles.commentCard}>
          <Text style={styles.commentEmail}>{comment.email}</Text>
          <Text style={styles.commentName}>{comment.name}</Text>
          <Text style={styles.commentBody}>{comment.body}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5", padding: 10 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    elevation: 2,
  },
  title: {
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 18,
    marginBottom: 10,
  },
  body: { textAlign: "center", marginBottom: 15 },
  divider: { height: 1, backgroundColor: "#ccc", marginVertical: 10 },
  subtitle: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 5,
    textAlign: "center",
  },
  commentHeader: {
    fontWeight: "bold",
    fontSize: 18,
    marginBottom: 10,
    marginLeft: 5,
  },
  commentCard: {
    backgroundColor: "#e9ecef",
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
  commentEmail: { fontWeight: "bold", color: "#555", fontSize: 12 },
  commentName: { fontWeight: "bold", fontSize: 14, marginVertical: 4 },
  commentBody: { fontSize: 13, color: "#333" },
});
