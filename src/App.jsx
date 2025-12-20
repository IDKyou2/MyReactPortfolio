import Header from './Header.jsx'
import Footer from './Footer.jsx'
import Food from './Food.jsx'
import Card from './Card.jsx'
import "tailwindcss";

function App() {
  // Diri mag edit
  return (
    <>
      <Header />
      {/*
      <Food />
      */}
      <div className="flex justify-center items-center min-h-screen">
      <Card />
      </div>
 
      <br></br>
  

      <Footer />
    </>
  );


}

export default App
