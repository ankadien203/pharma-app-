import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { useRouter } from "expo-router";

export default function HomeScreen() {
  const router = useRouter();

  const startQuiz = () => {
    router.push({
      pathname: "/quiz/play",
      params: { count: "200" },
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>PharmaQuiz</Text>
            <Text style={styles.subtitle}>Học tập thông minh mỗi ngày</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>P</Text>
          </View>
        </View>

        <View style={styles.welcome}>
          <Text style={styles.welcomeTitle}>Xin chào! 👋</Text>
          <Text style={styles.welcomeText}>
            Sẵn sàng ôn tập kiến thức Quản lý Dược chưa?
          </Text>
        </View>

        <View style={styles.banner}>
          <Text style={styles.bannerLabel}>PHARMAQUIZ</Text>
          <Text style={styles.bannerTitle}>
            Chinh phục kiến thức{"\n"}Dược bệnh viện
          </Text>
          <Text style={styles.bannerText}>Luyện tập mọi lúc, mọi nơi</Text>

          <TouchableOpacity
            style={styles.startButton}
            onPress={startQuiz}
            activeOpacity={0.8}
          >
            <Text style={styles.startButtonText}>Bắt đầu học →</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Tổng quan học tập</Text>

        <View style={styles.stats}>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>📚</Text>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Câu đã học</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statIcon}>🎯</Text>
            <Text style={styles.statNumber}>0%</Text>
            <Text style={styles.statLabel}>Độ chính xác</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Chức năng học tập</Text>

        <TouchableOpacity
          style={styles.featureCard}
          onPress={startQuiz}
          activeOpacity={0.8}
        >
          <Text style={styles.featureIcon}>📝</Text>
          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>Luyện tập trắc nghiệm</Text>
            <Text style={styles.featureDescription}>
              Làm bài và kiểm tra kiến thức
            </Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.featureCard} activeOpacity={0.8}>
          <Text style={styles.featureIcon}>📖</Text>
          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>Ôn tập theo chủ đề</Text>
            <Text style={styles.featureDescription}>
              Học từng phần kiến thức
            </Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.featureCard} activeOpacity={0.8}>
          <Text style={styles.featureIcon}>📊</Text>
          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>Lịch sử học tập</Text>
            <Text style={styles.featureDescription}>
              Theo dõi kết quả luyện tập
            </Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F8FC",
  },
  header: {
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#1746A2",
  },
  subtitle: {
    color: "#7B8498",
    fontSize: 13,
    marginTop: 4,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: "#1746A2",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 20,
  },
  welcome: {
    paddingHorizontal: 22,
    marginTop: 12,
    marginBottom: 20,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#17233D",
  },
  welcomeText: {
    fontSize: 14,
    color: "#7B8498",
    marginTop: 7,
  },
  banner: {
    marginHorizontal: 20,
    padding: 22,
    borderRadius: 20,
    backgroundColor: "#1746A2",
  },
  bannerLabel: {
    color: "#BBD1FF",
    fontWeight: "bold",
    fontSize: 12,
    letterSpacing: 2,
  },
  bannerTitle: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "bold",
    marginTop: 13,
    lineHeight: 32,
  },
  bannerText: {
    color: "#DCE7FF",
    fontSize: 13,
    marginTop: 9,
  },
  startButton: {
    backgroundColor: "#FFFFFF",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 10,
    alignSelf: "flex-start",
    marginTop: 18,
  },
  startButtonText: {
    color: "#1746A2",
    fontWeight: "bold",
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#17233D",
    marginHorizontal: 22,
    marginTop: 27,
    marginBottom: 14,
  },
  stats: {
    flexDirection: "row",
    marginHorizontal: 20,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 17,
    borderRadius: 15,
    elevation: 2,
  },
  statIcon: {
    fontSize: 23,
  },
  statNumber: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#1746A2",
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: "#7B8498",
    marginTop: 4,
  },
  featureCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginBottom: 11,
    padding: 15,
    borderRadius: 14,
    elevation: 1,
  },
  featureIcon: {
    fontSize: 26,
    marginRight: 14,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    color: "#17233D",
    fontSize: 14,
    fontWeight: "bold",
  },
  featureDescription: {
    color: "#8992A5",
    fontSize: 12,
    marginTop: 5,
  },
  arrow: {
    color: "#1746A2",
    fontSize: 27,
  },
});
