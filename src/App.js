import React, { useState } from 'react';
import{FaSun, FaMoon} from "react-icons/fa";
import './App.css';
import { Header } from './component/Header';
import { Footer } from './component/Footer';

function App() {
 const [darkMode, setDarkMode] = useState(false);


  return (
    <div className={darkMode ? "app-dark-mode" : "App"}>
      <div className='dark-mode-toggle'>
        <button onClick={() => setDarkMode(!darkMode)} style={{display: 'flex', justifyContent: 'end'}}>
          {darkMode ? <FaSun style={{ color: "#FFA500", fontSize: "1.5rem" }}/> : <FaMoon />}
        </button>
      </div>
     <Header />

      <main className='header-func'>
        <section className='column1'>Section 1</section>
        <section className='column1'>Section 2</section>
        <section className='column1'>Section 3</section>
      </main>
     <Footer />
    </div>
  );
};

export default App;
