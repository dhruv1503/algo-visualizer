import "./App.css";
import { SelectionSort } from "./components/SelectionSort/SelectionSort";
import { Route, Routes } from "react-router";
import { Navbar } from "./components/Navbar/Navbar";
import { BubbleSort } from "./components/BubbleSort/BubbleSort";
import { InsertionSort } from "./components/InsertionSort/InsertionSort";
import { BinarySearch } from "./components/BinarySearch/BinarySearch";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/selection-sort" element={<SelectionSort />} />
        <Route path="/bubble-sort" element={<BubbleSort />} />
        <Route path="/insertion-sort" element={<InsertionSort />} />
        <Route path="/binary-search" element={<BinarySearch />} />
      </Routes>
    </>
  );
}

export default App;
