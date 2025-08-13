import { useState } from 'react';
import Header from './components/Header';
import UserInput from './components/UserInput';
import Results from './components/Results';

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 10_000,
    annualInvesmtnet: 1200,
    expectedReturn: 6,
    duration: 10,
  });

  const handleUserInputChange = (inputIdentifier, newValue) => {
    setUserInput((prevUserInput) => {
      return {
        ...prevUserInput,
        [inputIdentifier]: newValue,
      };
    });
  };

  return (
    <>
      <Header />
      <UserInput onInputChange={handleUserInputChange} userInput={userInput} />
      <Results userInput={userInput} />
    </>
  );
}

export default App;
