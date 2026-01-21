import "./App.css";
import Card from "./components/Card";

function App() {
  return (
    <>
      <div className="mx-auto">
        <h1 className="text-4xl text-center font-bold">
          Designing Card with Tailwind
        </h1>
        <div className="flex gap-5">
          <Card title="Buy Coffee"/>
          <Card/>
        </div>
      </div>
    </>
  );
}

export default App;
