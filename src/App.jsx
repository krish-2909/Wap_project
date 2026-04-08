import { useState } from "react";

export default function App() {
  const choices = ["rock", "paper", "scissors"];

  const [userChoice, setUserChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");
  const [result, setResult] = useState("");
  const [rounds, setRounds] = useState(0);
  const [history, setHistory] = useState([]);
  const [streak, setStreak] = useState(0);

  const play = (choice) => {
    const computer = choices[Math.floor(Math.random() * 3)];

    let gameResult = "";

    if (choice === computer) {
      gameResult = "Draw ";
      setStreak(0);
    } else if (
      (choice === "rock" && computer === "scissors") ||
      (choice === "paper" && computer === "rock") ||
      (choice === "scissors" && computer === "paper")
    ) {
      gameResult = "You Win ";
      setStreak((prev) => prev + 1);
    } else {
      gameResult = "Computer Wins ";
      setStreak(0);
    }

    setUserChoice(choice);
    setComputerChoice(computer);
    setResult(gameResult);
    setRounds((prev) => prev + 1);

    setHistory((prev) => [
      { user: choice, computer: computer, result: gameResult },
      ...prev,
    ]);
  };

  const resetGame = () => {
    setUserChoice("");
    setComputerChoice("");
    setResult("");
    setRounds(0);
    setHistory([]);
    setStreak(0);
  };

  return (
    <div style={styles.container}>
      <h1>Rock Paper Scissors</h1>

      <div style={styles.buttons}>
        <button onClick={() => play("rock")}> Rock 🪨</button>
        <button onClick={() => play("paper")}> Paper 📄</button>
        <button onClick={() => play("scissors")}> Scissors ✂️</button>
      </div>

      <p><b>Rounds Played:</b> {rounds}</p>
      <p><b>Win Streak:</b> {streak}</p>

      {userChoice && (
        <p>
          You: <b>{userChoice}</b> | Computer: <b>{computerChoice}</b>
        </p>
      )}

      <h2>{result}</h2>

      <button onClick={resetGame} style={styles.reset}>
        🔄 Reset Game
      </button>

      <div style={styles.history}>
        <h3>Move History</h3>
        {history.length === 0 && <p>No games played yet</p>}
        {history.map((item, index) => (
          <div key={index} style={styles.historyItem}>
            #{history.length - index} → You: {item.user} | CPU: {item.computer} | {item.result}
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "40px",
    fontFamily: "Arial",
  },
  buttons: {
    margin: "20px",
  },
  reset: {
    marginTop: "15px",
    padding: "8px 12px",
    cursor: "pointer",
  },
  history: {
    marginTop: "25px",
    maxWidth: "400px",
    marginInline: "auto",
    textAlign: "left",
  },
  historyItem: {
    padding: "5px 0",
    borderBottom: "1px solid #ddd",
    fontSize: "14px",
  },
};