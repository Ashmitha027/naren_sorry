import { useState } from "react";
import "./App.css";

import Welcome from "./components/Welcome";
import Memories from "./components/Memories";
import Apology from "./components/Apology";
import Forgive from "./components/Forgive";
import Final from "./components/Final";

export default function App() {

  const [page, setPage] = useState(0);

  const pages = [
    <Welcome next={() => setPage(1)} />,
    <Memories next={() => setPage(2)} />,
    <Apology next={() => setPage(3)} />,
    <Forgive next={() => setPage(4)} />,
    <Final />
  ];

  return (
    <div className="app">
      {pages[page]}
    </div>
  );
}