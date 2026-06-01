import Hero from "../components/Hero";

import PredictionForm from "../components/PredictionForm";

import AIChatWidget from "../components/AIChatWidget";

import Blogs from "../components/Blogs";

import Events from "../components/Events";

import Leaderboard from "../components/Leaderboard";

import History from "../components/History";

import Predictiondashboard from "../components/Predictiondashboard";

const Home = () => {

  return (

    <div className="space-y-24">

      <Hero />

      <Events/>

      <PredictionForm />

      <Predictiondashboard />

      <History />

      <Leaderboard />

      <AIChatWidget />

      <Blogs />

    </div>
  );
};

export default Home;