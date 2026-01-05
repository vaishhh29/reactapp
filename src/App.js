import { Route,Routes } from "react-router-dom";
import Increment from "./increment";

function App() {
  return (
 <Routes>
 <Route path="/" element={<Increment/>}/>
 </Routes>
  );
}

export default App;

