export function fisherYatesShuffle<T>(array: T[]): T[] {
  const result = [...array]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

// Shuffle question options and update correctAnswer index accordingly
export function shuffleQuestionOptions(question: {
  options: string[]
  correctAnswer: number
}): { options: string[]; correctAnswer: number } {
  const correctOption = question.options[question.correctAnswer]
  const shuffledOptions = fisherYatesShuffle([...question.options])
  const newCorrectAnswer = shuffledOptions.indexOf(correctOption)

  return {
    options: shuffledOptions,
    correctAnswer: newCorrectAnswer,
  }
}
