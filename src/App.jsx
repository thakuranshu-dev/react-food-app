import { useEffect, useState } from 'react'
import './App.css'
import {Header} from './components/header/Header';
import {Sidebar} from './components/sidebar/Sidebar';

function App() {
  const [sidebar, setSidebar] = useState(false);

  useEffect(()=>console.log(sidebar),[sidebar]);

  function showSidebar(){
    if(sidebar){
      setSidebar(false);
    }else{
      setSidebar(true);
    }
  }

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

      <div className='sidebar'
      
    >
    <Sidebar />
    </div>
    
    <button 
      onClick={()=> sidebar ? setSidebar(false) : setSidebar(true)}
    >
      A
    </button>
    </>
  )
}

export default App
