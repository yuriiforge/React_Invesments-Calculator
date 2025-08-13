import logo from '../assets/investment-calculator-logo.png';

const Header = () => {
  return (
    <header id="header">
      <img src={logo} alt="Investment logo" />
      <h1>Investments Calculator</h1>
    </header>
  );
};

export default Header;
