import { useState } from "react";

function GugudanGPT() {
  const [num, setNum] = useState(2);
  const [result, setResult] = useState([]);

  const handleChange = (e) => {
    const value = parseInt(e.target.value);
    if (value >= 2 && value <= 9) {
      setNum(value);
      generateGugudan(value);
    }
  };

  const generateGugudan = (n) => {
    const items = [];
    for (let i = 1; i <= 9; i++) {
      items.push(`${n} × ${i} = ${n * i}`);
    }
    setResult(items);
  };

  // 초기 로드 시 구구단 생성
  useState(() => {
    generateGugudan(num);
  }, []);

  return (
    <div style={styles.container}>
      <h2>구구단</h2>
      <div style={styles.selectBox}>
        <label htmlFor="gugudan">단 선택: </label>
        <select
          id="gugudan"
          value={num}
          onChange={handleChange}
          style={styles.select}
        >
          {[2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
            <option key={n} value={n}>
              {n}단
            </option>
          ))}
        </select>
      </div>
      <div style={styles.resultContainer}>
        {result.map((item, index) => (
          <div key={index} style={styles.resultItem}>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    maxWidth: "400px",
    margin: "20px auto",
    border: "1px solid #ddd",
    borderRadius: "8px",
    backgroundColor: "#f9f9f9",
  },
  selectBox: {
    marginBottom: "20px",
    textAlign: "center",
  },
  select: {
    padding: "8px 12px",
    marginLeft: "10px",
    fontSize: "16px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
  resultContainer: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "8px",
  },
  resultItem: {
    padding: "10px",
    backgroundColor: "#fff",
    border: "1px solid #e0e0e0",
    borderRadius: "4px",
    textAlign: "center",
    fontSize: "14px",
    fontWeight: "500",
  },
};

export default GugudanGPT;
