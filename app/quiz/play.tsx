import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { createQuiz, checkAnswer } from '../../src/services/quizService';

export default function QuizPlayScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const quizQuestions = useMemo(
    () =>
      createQuiz(
        Number(params.count) || 10,
        typeof params.categoryId === 'string'
          ? params.categoryId
          : undefined
      ),
    [params.count, params.categoryId]
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState<Record<number, boolean>>({});

  const currentQuestion = quizQuestions[currentIndex];

  if (!currentQuestion) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.emptyText}>Chưa có câu hỏi.</Text>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.back()}
        >
          <Text style={styles.primaryButtonText}>Quay lại</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const total = quizQuestions.length;
  const selectedAnswer = answers[currentQuestion.id];
  const isChecked = checked[currentQuestion.id] === true;
  const isCorrect = selectedAnswer
    ? checkAnswer(currentQuestion, selectedAnswer)
    : false;

  const correctOption = currentQuestion.options?.find(
    option => option.id === currentQuestion.correctAnswer
  );

  const progress = ((currentIndex + 1) / total) * 100;

  const selectAnswer = (optionId: string) => {
    if (isChecked) return;

    setAnswers(previous => ({
      ...previous,
      [currentQuestion.id]: optionId,
    }));
  };

  const checkCurrentAnswer = () => {
    if (!selectedAnswer) {
      Alert.alert('Chưa chọn đáp án', 'Vui lòng chọn một đáp án trước.');
      return;
    }

    setChecked(previous => ({
      ...previous,
      [currentQuestion.id]: true,
    }));
  };

  const finishQuiz = () => {
    const correct = quizQuestions.filter(question =>
      checkAnswer(question, answers[question.id] || '')
    ).length;

    const score = total
      ? Math.round((correct / total) * 100)
      : 0;

    router.replace({
      pathname: '/quiz/result',
      params: {
        total: String(total),
        correct: String(correct),
        score: String(score),
      },
    });
  };

  const nextQuestion = () => {
    if (!isChecked) {
      Alert.alert(
        'Chưa kiểm tra đáp án',
        'Bạn cần kiểm tra đáp án trước khi chuyển câu.'
      );
      return;
    }

    if (currentIndex < total - 1) {
      setCurrentIndex(previous => previous + 1);
    } else {
      finishQuiz();
    }
  };

  const renderOption = (optionId: string, optionText: string) => {
    const isSelected = selectedAnswer === optionId;
    const isCorrectOption = optionId === currentQuestion.correctAnswer;

    let optionStyle = {};
    let labelStyle = {};

    if (isChecked && isCorrectOption) {
      optionStyle = styles.correctOption;
      labelStyle = styles.correctOptionLabel;
    } else if (isChecked && isSelected && !isCorrect) {
      optionStyle = styles.wrongOption;
      labelStyle = styles.wrongOptionLabel;
    } else if (isSelected) {
      optionStyle = styles.selectedOption;
      labelStyle = styles.selectedOptionLabel;
    }

    return (
      <TouchableOpacity
        key={optionId}
        style={[styles.option, optionStyle]}
        activeOpacity={0.8}
        disabled={isChecked}
        onPress={() => selectAnswer(optionId)}
      >
        <View style={[styles.optionLabel, labelStyle]}>
          <Text
            style={[
              styles.optionLabelText,
              (isSelected || (isChecked && isCorrectOption)) &&
                styles.whiteText,
            ]}
          >
            {optionId}
          </Text>
        </View>

        <Text style={styles.optionText}>{optionText}</Text>

        {isChecked && isCorrectOption && (
          <Text style={styles.correctIcon}>✓</Text>
        )}

        {isChecked && isSelected && !isCorrect && (
          <Text style={styles.wrongIcon}>✕</Text>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.backText}>‹ Quay lại</Text>
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Luyện tập</Text>

          <Text style={styles.questionCount}>
            {currentIndex + 1}/{total}
          </Text>
        </View>

        <View style={styles.progressContainer}>
          <View style={styles.progressBackground}>
            <View
              style={[
                styles.progressBar,
                { width: `${progress}%` },
              ]}
            />
          </View>

          <Text style={styles.progressText}>
            Tiến độ {Math.round(progress)}%
          </Text>
        </View>

        <View style={styles.questionCard}>
          <View style={styles.questionMeta}>
            <Text style={styles.questionTag}>
              CÂU HỎI {currentIndex + 1}
            </Text>

            <Text style={styles.levelTag}>
              Cấp độ {currentQuestion.level}
            </Text>
          </View>

          <Text style={styles.questionText}>
            {currentQuestion.question}
          </Text>

          <Text style={styles.instruction}>
            Chọn một đáp án đúng nhất
          </Text>
        </View>

        <Text style={styles.answerTitle}>
          CÁC PHƯƠNG ÁN TRẢ LỜI
        </Text>

        {currentQuestion.options?.map(option =>
          renderOption(option.id, option.text)
        )}

        {isChecked && (
          <View
            style={[
              styles.feedback,
              isCorrect
                ? styles.correctFeedback
                : styles.wrongFeedback,
            ]}
          >
            <Text style={styles.feedbackTitle}>
              {isCorrect ? '✓ Chính xác!' : '✕ Chưa chính xác!'}
            </Text>

            {!isCorrect && (
              <Text style={styles.feedbackText}>
                Đáp án đúng: {currentQuestion.correctAnswer}
                {correctOption
                  ? ` - ${correctOption.text}`
                  : ''}
              </Text>
            )}

            {isCorrect && (
              <Text style={styles.feedbackText}>
                Bạn đã chọn đúng đáp án.
              </Text>
            )}
          </View>
        )}

        <View style={styles.footer}>
          {currentIndex > 0 && (
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() =>
                setCurrentIndex(previous => previous - 1)
              }
            >
              <Text style={styles.secondaryButtonText}>
                Câu trước
              </Text>
            </TouchableOpacity>
          )}

          {!isChecked ? (
            <TouchableOpacity
              style={[
                styles.primaryButton,
                !selectedAnswer && styles.disabledButton,
              ]}
              disabled={!selectedAnswer}
              onPress={checkCurrentAnswer}
            >
              <Text style={styles.primaryButtonText}>
                Kiểm tra đáp án
              </Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={nextQuestion}
            >
              <Text style={styles.primaryButtonText}>
                {currentIndex === total - 1
                  ? 'Xem kết quả'
                  : 'Câu tiếp theo →'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FC',
  },
  content: {
    padding: 20,
    paddingBottom: 35,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  backText: {
    color: '#1746A2',
    fontSize: 15,
    fontWeight: '600',
  },
  headerTitle: {
    color: '#17233D',
    fontSize: 18,
    fontWeight: 'bold',
  },
  questionCount: {
    color: '#1746A2',
    fontWeight: 'bold',
  },
  progressContainer: {
    marginBottom: 25,
  },
  progressBackground: {
    height: 8,
    backgroundColor: '#E2E8F0',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#1746A2',
    borderRadius: 10,
  },
  progressText: {
    color: '#7B8498',
    fontSize: 12,
    marginTop: 8,
  },
  questionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
    marginBottom: 25,
    elevation: 2,
  },
  questionMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  questionTag: {
    color: '#1746A2',
    fontWeight: 'bold',
    fontSize: 12,
  },
  levelTag: {
    color: '#7B8498',
    fontSize: 12,
  },
  questionText: {
    color: '#17233D',
    fontSize: 19,
    lineHeight: 29,
    fontWeight: 'bold',
  },
  instruction: {
    color: '#8992A5',
    fontSize: 13,
    marginTop: 15,
  },
  answerTitle: {
    color: '#7B8498',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 13,
  },
  option: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectedOption: {
    borderColor: '#1746A2',
    backgroundColor: '#E8F0FF',
  },
  correctOption: {
    borderColor: '#16A34A',
    backgroundColor: '#DCFCE7',
  },
  wrongOption: {
    borderColor: '#DC2626',
    backgroundColor: '#FEE2E2',
  },
  optionLabel: {
    width: 35,
    height: 35,
    borderRadius: 10,
    backgroundColor: '#F0F2F7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 13,
  },
  selectedOptionLabel: {
    backgroundColor: '#1746A2',
  },
  correctOptionLabel: {
    backgroundColor: '#16A34A',
  },
  wrongOptionLabel: {
    backgroundColor: '#DC2626',
  },
  optionLabelText: {
    color: '#667085',
    fontWeight: 'bold',
  },
  whiteText: {
    color: '#FFFFFF',
  },
  optionText: {
    flex: 1,
    color: '#344054',
    fontSize: 14,
    lineHeight: 21,
  },
  correctIcon: {
    color: '#16A34A',
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  wrongIcon: {
    color: '#DC2626',
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  feedback: {
    padding: 15,
    borderRadius: 12,
    marginTop: 5,
  },
  correctFeedback: {
    backgroundColor: '#DCFCE7',
  },
  wrongFeedback: {
    backgroundColor: '#FEE2E2',
  },
  feedbackTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#17233D',
  },
  feedbackText: {
    marginTop: 7,
    color: '#344054',
    lineHeight: 21,
  },
  footer: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: '#1746A2',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13,
  },
  secondaryButton: {
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1746A2',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    color: '#1746A2',
    fontWeight: 'bold',
    fontSize: 13,
  },
  disabledButton: {
    opacity: 0.4,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    marginBottom: 20,
    color: '#667085',
  },
});
