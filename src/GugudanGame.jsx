import { useState, useEffect } from "react";

function GugudanGame() {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [message, setMessage] = useState("");
  const [score, setScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);

  // 새로운 문제 생성
  const generateNewQuestion = () => {
    const n1 = Math.floor(Math.random() * 8) + 2; // 2~9
    const n2 = Math.floor(Math.random() * 9) + 1; // 1~9
    setNum1(n1);
    setNum2(n2);
    setUserAnswer("");
    setMessage("");
  };

  // 게임 시작
  const startGame = () => {
    setGameStarted(true);
    setScore(0);
    setTotalQuestions(0);
    generateNewQuestion();
  };

  // 게임 초기화
  const resetGame = () => {
    setGameStarted(false);
    setScore(0);
    setTotalQuestions(0);
    setUserAnswer("");
    setMessage("");
  };

  // 답안 확인
  const checkAnswer = () => {
    if (!userAnswer) {
      setMessage("숫자를 입력하세요!");
      return;
    }

    const correctAnswer = num1 * num2;
    const userNum = parseInt(userAnswer);
    const newTotal = totalQuestions + 1;

    setTotalQuestions(newTotal);

    if (userNum === correctAnswer) {
      setMessage("✓ 정답입니다!");
      setScore(score + 1);
    } else {
      setMessage(`✗ 틀렸습니다. 정답은 ${correctAnswer}입니다.`);
    }

    setTimeout(() => {
      generateNewQuestion();
    }, 1500);
  };

  // 엔터키로 답 제출
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      checkAnswer();
    }
  };

  if (!gameStarted) {
    return (
      <div style={styles.container}>
        <h1 style={styles.title}>🎮 구구단 게임</h1>
        <p style={styles.description}>구구단을 맞춰보세요!</p>
        <button onClick={startGame} style={styles.startButton}>
          게임 시작
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🎮 구구단 게임</h1>

      <div style={styles.scoreBoard}>
        <div>
          점수: <span style={styles.scoreValue}>{score}</span>
        </div>
        <div>
          총 문제: <span style={styles.scoreValue}>{totalQuestions}</span>
        </div>
        {totalQuestions > 0 && (
          <div>
            정답률:
            <span style={styles.scoreValue}>
              {Math.round((score / totalQuestions) * 100)}%
            </span>
          </div>
        )}
      </div>

      <div style={styles.questionBox}>
        <div style={styles.question}>
          <span style={styles.number}>{num1}</span>
          <span style={styles.operator}>×</span>
          <span style={styles.number}>{num2}</span>
          <span style={styles.operator}>=</span>
          <span style={styles.question_mark}>?</span>
        </div>
      </div>

      <div style={styles.inputBox}>
        <input
          type="number"
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="답을 입력하세요"
          style={styles.input}
          autoFocus
        />
        <button onClick={checkAnswer} style={styles.submitButton}>
          제출
        </button>
      </div>

      {message && (
        <div
          style={{
            ...styles.message,
            backgroundColor: message.includes("정답") ? "#d4edda" : "#f8d7da",
            color: message.includes("정답") ? "#155724" : "#721c24",
          }}
        >
          {message}
        </div>
      )}

      <button onClick={resetGame} style={styles.resetButton}>
        게임 종료
      </button>
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    maxWidth: "500px",
    margin: "20px auto",
    border: "2px solid #007bff",
    borderRadius: "12px",
    backgroundColor: "#f0f8ff",
    textAlign: "center",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
  },
  title: {
    fontSize: "32px",
    marginBottom: "10px",
    color: "#007bff",
  },
  description: {
    fontSize: "16px",
    color: "#666",
    marginBottom: "20px",
  },
  scoreBoard: {
    display: "flex",
    justifyContent: "space-around",
    marginBottom: "20px",
    padding: "15px",
    backgroundColor: "#fff",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "bold",
  },
  scoreValue: {
    color: "#ff6b6b",
    fontSize: "20px",
    marginLeft: "5px",
  },
  questionBox: {
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "8px",
    marginBottom: "20px",
    border: "2px solid #007bff",
  },
  question: {
    fontSize: "48px",
    fontWeight: "bold",
    color: "#333",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "15px",
  },
  number: {
    color: "#007bff",
  },
  operator: {
    color: "#666",
    fontSize: "36px",
  },
  question_mark: {
    color: "#ff6b6b",
    fontSize: "48px",
  },
  inputBox: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
    justifyContent: "center",
  },
  input: {
    padding: "12px",
    fontSize: "18px",
    border: "2px solid #007bff",
    borderRadius: "4px",
    width: "150px",
    textAlign: "center",
  },
  submitButton: {
    padding: "12px 20px",
    fontSize: "16px",
    backgroundColor: "#28a745",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "background-color 0.3s",
  },
  message: {
    padding: "15px",
    borderRadius: "4px",
    marginBottom: "20px",
    fontSize: "16px",
    fontWeight: "bold",
  },
  startButton: {
    padding: "15px 30px",
    fontSize: "18px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "background-color 0.3s",
  },
  resetButton: {
    padding: "10px 20px",
    fontSize: "16px",
    backgroundColor: "#dc3545",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "background-color 0.3s",
  },
};

export default GugudanGame;
