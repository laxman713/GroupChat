
import Homepage from "./Pages/HomePage";
import {Routes,Route} from "react-router-dom";
import Signin from "./Pages/Signin";
import Signup from "./Pages/Signup";
function App() {
 return (
   <>
     <Routes>
       <Route path="/" element={<Homepage />} />
       <Route path="/signin" element={<Signin />} />
       <Route path="/signup" element={<Signup />} />
     </Routes>
   </>
 );
}

export default App;
