import AsyncStorage from '@react-native-async-storage/async-storage';
import { QuizResult } from '../types/question';

const HISTORY_KEY = '@pharmaquiz/history';

export async function saveQuizResult(
  result: QuizResult
): Promise<void> {
  try {
    const history = await getQuizHistory();

    const updatedHistory = [result, ...history];

    await AsyncStorage.setItem(
      HISTORY_KEY,
      JSON.stringify(updatedHistory)
    );
  } catch (error) {
    console.error('Không thể lưu kết quả:', error);
    throw error;
  }
}

export async function getQuizHistory(): Promise<QuizResult[]> {
  try {
    const data = await AsyncStorage.getItem(HISTORY_KEY);

    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Không thể đọc lịch sử:', error);
    return [];
  }
}

export async function clearQuizHistory(): Promise<void> {
  await AsyncStorage.removeItem(HISTORY_KEY);
}
