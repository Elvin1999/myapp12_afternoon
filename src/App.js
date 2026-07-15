import logo from "./logo.svg";
import "./App.css";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

function App() {
  return (
    <>
      <Header />
      <main className="container">
        <div className="app-layout">
          <ProductList />
          <Cart />
        </div>
      </main>
    </>
  );
}

export default App;
