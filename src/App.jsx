import Header from "./components/Header";
import Section from "./components/Section";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";
import produits from "./data/produits";
import "./App.css";

const App = () => {
  return (
    <>
      <Header />
      <Section titre="Nos produits">
        <ProductList produits={produits} />
      </Section>
      <Footer />
    </>
  );
};

export default App;