
import { Suspense } from "react";
import "./App.css";
import User from "./component/User";

const userpromise = fetch("http://localhost:3000/users")
.then(res=>res.json())
function App() {
  return (
    <>
      <h1>this is app</h1>

      <Suspense>
        <User userpromise={userpromise}></User>
      </Suspense>
    </>
  );
}

export default App;
