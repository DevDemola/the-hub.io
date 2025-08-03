import "./App.css";
import Header from "../Components/Header/Header";
import Title from "../Components/Title/title";
import Hero from "../Components/Hero/hero";
import Subpictures from "../Components/subpictures/subpictures";
import Body from "../Components/body/body";
import Scroll from "../Components/scrolltitle/scroll";
import Engineer from "../Components/engineering/engineering";
import Footer from "../Components/Footer/footer";
import Products from "../Components/products/products";
import Sales from "../Components/SALES/sales";
import Design from "../Components/Designjobs/Design";
import Operation from "../Components/Operations/Operation";
import Button from "../Components/Button/button";
import Grids from "../Components/Grid/Grid";

function App() {
  return (
    <>
      <Header />
      <Title />
      <Hero />
      <Subpictures />
      <Body />
      <Scroll />
      <Grids />
      <Engineer />
      <Products />
      <Design />
      <Sales />
      <Operation />
      <Button />
      <Footer />
    </>
  );
}
export default App;
