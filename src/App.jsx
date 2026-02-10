import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Body from './components/Body'
import Skills from './components/Skills'

function App() {
  return (
    <>
      <Header/>
     <Body/>
     <Skills skill={HTML}/>
     <Skills skill={CSS}/>
     <Skills skill={JavaScript}/>
      <Footer/>
    </>
  )
}

export default App;
