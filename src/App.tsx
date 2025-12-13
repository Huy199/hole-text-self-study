import { Button } from "@mui/material";
import { useModalContext } from "./context/ModalProvider";

function App() {
  const { setIsShow, setContent } = useModalContext();

  return (
    <>
      <h1 className="text-5xl bg-amber-400">Vite + React</h1>
      <Button variant="contained">abc</Button>
      <div
        onClick={() => {
          setIsShow(true);
          setContent(<>a</>);
        }}
      >
        abc
      </div>
    </>
  );
}

export default App;
