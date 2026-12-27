
import Homepage from "./Pages/HomePage";
import {Routes,Route} from "react-router-dom";
import Signin from "./Pages/Signin";
function App() {
 return (
   <>
     <Routes>
       <Route path="/" element={<Homepage />} />
       <Route path="/signin" element={<Signin />} />
     </Routes>
   </>
 );
}

export default App;
