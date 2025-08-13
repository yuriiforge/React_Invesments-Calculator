import { userInputFields } from '../constants/userInputFields';

const UserInput = ({ onInputChange, userInput }) => {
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
              onInputChange(
                userInputFields.initialInvestment,
                parseInt(e.target.value)
              )
            }
          />
        </p>
        <p>
          <label htmlFor="">Annual Investment</label>
          <input
            type="number"
            required
            value={userInput.annualInvestment}
            onChange={(e) =>
              onInputChange(
                userInputFields.annualInvestment,
                parseInt(e.target.value)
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
              onInputChange(
                userInputFields.expectedReturn,
                parseInt(e.target.value)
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
              onInputChange(userInputFields.duration, parseInt(e.target.value))
            }
          />
        </p>
      </div>
    </section>
  );
};

export default UserInput;
