import { BrowserRouter, Link, Routes, Route, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import RegisterForm from "./components/Forms";

function Home() {
  return <h2>Главная страница</h2>;
}

function About() {
  return <h2>О нас</h2>;
}

function Profile() {
  const { id } = useParams();
  return (
    <div>
      <h2>Профиль пользователя</h2>
      <p>ID пользователя: <strong>{id}</strong></p>
    </div>
  );
}

// 1
function SmartCounter() {
  const [count, setCount] = useState(0);
  const [info, setInfo] = useState("");

  useEffect(() => {
    if (count === 10) setInfo("Достигнут максимум!");
    else if (count === 0) setInfo("Достигнут минимум!");
    else setInfo("");
  }, [count]);

  return (
    <div>
      <h2>Smart Counter</h2>
      <p>Счетчик: {count}</p>
      {info && <p style={{ color: "red" }}>{info}</p>}
      <button onClick={() => count < 10 && setCount(count + 1)}>Увеличить</button>
      <button onClick={() => count > 0 && setCount(count - 1)}>Уменьшить</button>
      <button onClick={() => setCount(0)}>Сбросить</button>
    </div>
  );
}

// 2
function ControlledTimer() {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval = null;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval); 
  }, [isActive]);

  return (
    <div>
      <h2>Таймер: {seconds} сек.</h2>
      <button onClick={() => setIsActive(true)}>Старт</button>
      <button onClick={() => setIsActive(false)}>Пауза</button>
      <button onClick={() => { setIsActive(false); setSeconds(0); }}>Сброс</button>
    </div>
  );
}

// 3
function WindowTracker() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div>
      <h2>Размер окна</h2>
      <p>Ширина: {windowSize.width}px | Высота: {windowSize.height}px</p>
    </div>
  );
}

// 5
function SimpleCounter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Компонент Counter смонтирован");
  }, []);

  useEffect(() => {
    console.log(`Счётчик изменился: ${count}`);
  }, [count]);

  return (
    <div>
      <h2>Логирование</h2>
      <p>Значение: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(count - 1)}>-1</button>
      <p><small>Открой консоль F12</small></p>
    </div>
  );
}

// App
function App() {
  return (
    <BrowserRouter>
      <div>
        <nav>
          <Link to="/">Главная</Link> | 
          <Link to="/about"> О нас</Link> | 
          <Link to="/register"> Регистрация</Link> |
          <Link to="/profile/123456789"> Профиль</Link> |
          <Link to="/count"> Счетчик</Link> |
          <Link to="/timer"> Таймер</Link> |
          <Link to="/window"> Окно</Link> |
          <Link to="/logs"> Логи</Link>
        </nav>

        <hr />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/profile/:id" element={<Profile />} />
          <Route path="/count" element={<SmartCounter />} />
          <Route path="/timer" element={<ControlledTimer />} />
          <Route path="/window" element={<WindowTracker />} />
          <Route path="/logs" element={<SimpleCounter />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;