import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Testimonials from "./components/Testimonials";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import Formulaire from "./components/Formulaire";
import './index.css'
import About from "./components/About";

function App() {


  return (

    
      
    
       <div className="font-sans bg-gray-50">
        
      {/* Navbar */}
      <Navbar />

      <Hero />

      <Formulaire/>

      <About/>

      <Testimonials />
      
      <Newsletter />

      <Footer />
    </div>
    
  )
}

export default App
