import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Lightfrom from "./Lightfrom";
// import Tablefrom from "./Tablefrom";
import Tablefrom from "./Componet/Tablefrom";
import Lightfrom from "./Componet/Lightfrom";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Lightfrom />} />
        <Route path="/table" element={<Tablefrom />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
