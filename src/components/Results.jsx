import { calculateInvestmentResults } from '../util/investment';

const Results = ({ userInput }) => {
  console.log(userInput);
  const resultsData = calculateInvestmentResults(userInput);
  console.log(resultsData);
  return <div>Results</div>;
};

export default Results;
