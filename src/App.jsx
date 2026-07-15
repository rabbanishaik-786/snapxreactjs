import "./app.css";
import Header from "./components/header";
import Hero from "./components/hero";
import Categories from "./components/categories";
import PreviousContests from "./components/previouscontests";
import Pricing from "./components/pricing";
import Footer from "./components/footer";

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Categories />
      <PreviousContests />
      <Pricing />
      <Footer />
    </>
  );
}

export default App;