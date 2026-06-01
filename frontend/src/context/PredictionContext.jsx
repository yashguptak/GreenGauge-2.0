import {
  createContext,
  useState
} from "react";

export const PredictionContext =
  createContext();

export const PredictionProvider = ({
  children
}) => {

  const [predictionResult,
    setPredictionResult] =
      useState(null);

  return (

    <PredictionContext.Provider
      value={{
        predictionResult,
        setPredictionResult
      }}
    >

      {children}

    </PredictionContext.Provider>
  );
};