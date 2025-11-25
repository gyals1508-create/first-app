import { useRef, useState } from "react";

// export default 다른데서 import 하기 위함
export default function Gugudan() {
  const inputEl = useRef(null);
  //구구단 문제를 만들어 답을 맞추는 게임
  const [num1, setNum1] = useState(Math.ceil(Math.random() * 9)); //첫번째 숫자(랜덤숫자)
  const [num2, setNum2] = useState(Math.ceil(Math.random() * 9)); //두번째 숫자(랜덤숫자)
  const [value, setValue] = useState(""); // 숫자 입력창의 값
  const [score, setScore] = useState(0);
  const [result, setResult] = useState(""); //딩동댕! 또는 땡!
  console.log("입력값: " + value); //현재 입력된 값이 나옴
  //함수
  function onSubmit(e) {
    e.preventDefault(); //이벤트 중지
    if (parseInt(value) === num1 * num2) {
      setScore(score + 1);
      setResult("딩동댕!");
      setNum1(Math.ceil(Math.random() * 9));
      setNum2(Math.ceil(Math.random() * 9));
      setValue("");
      inputEl.current.focus(); //입력창 포커스됨
    } else {
      setScore(score - 1);
      setResult("땡!");
    }
  }
  return (
    <>
      <div>
        {num1} 곱하기 {num2} 는?
      </div>
      <form onSubmit={onSubmit}>
        <input
          ref={inputEl}
          type="number"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
          }}
        />
        <button>입력!</button>
      </form>
      <div>
        {result} 점수 : {score}
      </div>
    </>
  );
}
