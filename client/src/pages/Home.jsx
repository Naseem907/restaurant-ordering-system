
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />

        <section className="welcome-section" id="about">
          <span>WHY CHOOSE US</span>
          <h2>Good Food, Great Experience</h2>
          <p>
            Order your favorite dishes online or reserve your
            table with just a few clicks.
          </p>
        </section>
      </main>
    </>
  );
}

export default Home;
