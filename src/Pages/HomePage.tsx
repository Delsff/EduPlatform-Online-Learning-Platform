import { Header } from '../components/firstPage/Header';
import { FirstMain } from '../components/firstPage/FirstMain';
import { SecondMain } from '../components/firstPage/SecondMain';
import { ThreeMain } from '../components/firstPage/ThreeMain';
import { Footer } from '../components/firstPage/Footer';
import { ToggleWindowClick } from '../StoreOpen/WindowOpen';

export const Home = () => {
  return (
    <>
      <Header />
      <ToggleWindowClick />
      <FirstMain />
      <SecondMain />
      <ThreeMain />
      <Footer />
    </>
  );
};
