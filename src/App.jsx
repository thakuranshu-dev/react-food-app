import { useState } from 'react'
import './App.css'
import {Header} from './components/header/Header'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header />

    <div className="hero"></div>
      <div className="banner">
        <img src="" alt="Banner image" />
      </div>
      <div className="main-container">
        <div className="categories">
          Popular categories
        </div>
        <div className="restaurants">
          Featured Reataurant
        </div>
      </div>
    </>
  )
}

export default App
