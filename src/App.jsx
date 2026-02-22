import "./App.css";
import Entry from "./components/Entry";
import Header from "./components/Header";
import Data from "./assets/data.js";

function App() {
  const AllData = Data.map((info) => {
    return <Entry key={info.id} {...info} />;
  });
  return (
    <>
      <Header />
      <main className="container">{AllData}</main>
    </>
  );
}

export default App;
