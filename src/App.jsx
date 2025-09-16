import { Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Notes from "./components/Notes";
import Archive from "./components/Archive";
import Trash from "./components/Trash";
import Edit from "./components/Edit";
import Remainders from "./components/Remainders";
import { NotesProvider } from "./context/NotesContext";

function App() {
  return (
    <NotesProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Notes />} />
          <Route path="Archive" element={<Archive />} />
          <Route path="Trash" element={<Trash />} />
          <Route path="Edit" element={<Edit />} />
          <Route path="Remainders" element={<Remainders />} />
        </Route>
      </Routes>
    </NotesProvider>
  );
}

export default App;
