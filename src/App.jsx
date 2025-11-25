import { useState } from "react";
import "./App.css";

function App() {
  // 자바스크립트
  const pets = [
    { name: "줄리아", species: "cat", age: "5", id: 123456789 },
    { name: "라이언", species: "dog", age: "3", id: 987654321 },
    { name: "플로피", species: "rabbit", age: "2", id: 123123123 },
  ];
  return (
    <>
      <Header />
      <LikeArea />
      {/* jsx에서 클래스=>클래스네임 */}
      <ul>
        {pets.map((pet) => {
          return (
            // 항상 map 반복문을 쓸때 컴포넌트에 key속성을 넣어준다(유니크한 값)
            <Pet
              key={pet.id}
              name={pet.name}
              species={pet.species}
              age={pet.age}
            />
          );
        })}
      </ul>
      <Timer />
      <Footer name="부산IT센터" />
      <Footer name="서울IT센터" />
    </>
  );
}
function LikeArea() {
  const [count, setCount] = useState(0);
  function plus() {
    setCount(count + 1);
  }
  function minus() {
    if (count > 0) {
      setCount(count - 1);
    }
  }
  return (
    <>
      <button onClick={plus}>추천하기</button>
      <button onClick={minus}>비추하기</button>
      <h2>이 페이지를 {count} 번 추천 했습니다.</h2>
    </>
  );
}
function Pet(props) {
  return (
    <li>
      {props.name}은 {props.species}이고 {props.age}살 이다.
    </li>
  );
}
function Footer(props) {
  return <footer>@{props.name}</footer>;
}

//state변수값이 바뀌면 컴포넌트가 화면에서 재렌더링
function Timer() {
  // const [변수,셋변수] = useState(변수의 초기값);
  const [time, setTime] = useState(new Date().toLocaleString());
  //1초에 한번씩 시간을 세팅한다.
  setTimeout(() => {
    setTime(new Date().toLocaleString());
  }, 1000); //1초에 한번씩 시간을 업데이트함
  return <p className="now">현재 시간 : {time}</p>;
}

// 헤더 컴포넌트(재사용하기 좋다)
function Header() {
  return <h1>JSX는 자바스크립트 + HTML</h1>;
}

export default App;
