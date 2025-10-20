import Hero from "./components/Hero";

function App() {
  return (
    <>
      <div className="h-[20vh] md:h-[28vh]" aria-hidden="true" />

      <div className="w-full h-full flex justify-center items-center">
        <Hero />
      </div>
    </>
  );
}

export default App;
