import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function QuizResultScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const total = Number(params.total) || 0;
  const correct = Number(params.correct) || 0;
  const score = Number(params.score) || 0;
  const wrong = total - correct;

  const message =
    score >= 80
      ? 'Xuất sắc! Bạn nắm kiến thức rất tốt.'
      : score >= 50
      ? 'Khá tốt! Hãy tiếp tục cố gắng nhé.'
      : 'Đừng nản lòng! Hãy ôn tập thêm nhé.';

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <Text style={styles.logo}>PharmaQuiz</Text>

      <View style={styles.resultCard}>
        <Text style={styles.icon}>🏆</Text>

        <Text style={styles.title}>Hoàn thành bài thi!</Text>

        <Text style={styles.message}>{message}</Text>

        <View style={styles.scoreCircle}>
          <Text style={styles.score}>{score}%</Text>
          <Text style={styles.scoreLabel}>Điểm số</Text>
        </View>

        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{total}</Text>
            <Text style={styles.statLabel}>Tổng câu</Text>
          </View>

          <View style={styles.stat}>
            <Text style={[styles.statNumber, { color: '#16A34A' }]}>
              {correct}
            </Text>
            <Text style={styles.statLabel}>Câu đúng</Text>
          </View>

          <View style={styles.stat}>
            <Text style={[styles.statNumber, { color: '#DC2626' }]}>
              {wrong}
            </Text>
            <Text style={styles.statLabel}>Câu sai</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.replace('/')}
        >
          <Text style={styles.primaryButtonText}>
            Về trang chủ
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => router.replace('/quiz/play')}
        >
          <Text style={styles.secondaryButtonText}>
            Luyện tập lại
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FC',
    padding: 22,
    justifyContent: 'center',
  },
  logo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1746A2',
    textAlign: 'center',
    marginBottom: 30,
  },
  resultCard: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 22,
    alignItems: 'center',
    elevation: 3,
  },
  icon: {
    fontSize: 55,
  },
  title: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#17233D',
    marginTop: 15,
  },
  message: {
    color: '#7B8498',
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 21,
  },
  scoreCircle: {
    width: 145,
    height: 145,
    borderRadius: 73,
    borderWidth: 9,
    borderColor: '#1746A2',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 28,
  },
  score: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#1746A2',
  },
  scoreLabel: {
    color: '#7B8498',
    fontSize: 13,
  },
  stats: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
    marginBottom: 30,
  },
  stat: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#17233D',
  },
  statLabel: {
    fontSize: 12,
    color: '#7B8498',
    marginTop: 5,
  },
  primaryButton: {
    backgroundColor: '#1746A2',
    padding: 16,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  secondaryButton: {
    padding: 15,
    marginTop: 8,
  },
  secondaryButtonText: {
    color: '#1746A2',
    fontWeight: 'bold',
  },
});
