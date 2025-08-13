import { useState } from 'react';
import { userInputFields } from '../constants/userInputFields';

const UserInput = () => {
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
    <section id="user-input">
      <div className="input-group">
        <p>
          <label htmlFor="">Initial Investment</label>
          <input
            type="number"
            required
            value={userInput.initialInvestment}
            onChange={(e) =>
              handleUserInputChange(
                userInputFields.initialInvestment,
                e.target.value
              )
            }
          />
        </p>
        <p>
          <label htmlFor="">Annual Investment</label>
          <input
            type="number"
            required
            value={userInput.annualInvesmtnet}
            onChange={(e) =>
              handleUserInputChange(
                userInputFields.annualInvesmtnet,
                e.target.value
              )
            }
          />
        </p>
      </div>
      <div className="input-group">
        <p>
          <label htmlFor="">Expected return</label>
          <input
            type="number"
            required
            value={userInput.expectedReturn}
            onChange={(e) =>
              handleUserInputChange(
                userInputFields.expectedReturn,
                e.target.value
              )
            }
          />
        </p>
        <p>
          <label htmlFor="">Duration</label>
          <input
            type="number"
            required
            value={userInput.duration}
            onChange={(e) =>
              handleUserInputChange(userInputFields.duration, e.target.value)
            }
          />
        </p>
      </div>
    </section>
  );
};

export default UserInput;
