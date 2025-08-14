import SearchBar from "./components/SearchBar";
import RepoList from "./components/RepoList";
import "./App.css";
import { useState } from "react";

function App() {
  const [username, setUsername] = useState("");

  return (
    <>
      <div className="flex flex-col justify-center items-center ">
        <SearchBar setUsername={setUsername} />
        {username && <RepoList username={username}/>}
      </div>
    </>
  );
}

export default App;
