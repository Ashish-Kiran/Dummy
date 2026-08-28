import React from "react";
import CircuitBackground from "./Components/Background/CircuitBackground.jsx";
import CircuitBoardBackground from "./Components/Background/CircuitBoardBackground.jsx";
import PcbCircuitBackground from "./Components/Background/PcbCircuitBackground.jsx";
import ServoSwarmBackground from "./Components/Background/ServoSwarmBackground.jsx";
import Hero from "./Components/Background/Hero.jsx";
import HeroSection from "./Components/Background/Hero.jsx";
import EventsSection from "./Components/Event/Event.jsx";
import Header from "./Components/Header/Header.jsx";
import Footer from "./Components/Footer/Footer.jsx";
import HeroOne from "./Components/Hero/HeroOne.jsx";
import HeroTwo from "./Components/Hero/HeroTwo.jsx";
// import Team from "./Components/Team/Team.jsx";
// import team from "./assets/TeamData.js";

function App() {
  return (
    <>
      <CircuitBoardBackground>
        <Header />
        <Hero />
        <HeroOne />
        <EventsSection />
        <HeroTwo />
        {/* <Team
          eyebrow="THE PEOPLE BEHIND IT"
          title="Meet the team"
          members={team}
        />
        Hi Ashish 
        */}

        <Footer />
      </CircuitBoardBackground>
    </>
  );
}

export default App;
