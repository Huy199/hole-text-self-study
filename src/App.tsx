import { useModalContext } from "./context/ModalProvider";

function App() {
  const { setIsShow } = useModalContext();

  return (
    <>
      <h1 className="text-5xl bg-amber-400">Vite + React</h1>
      <div onClick={() => setIsShow(true)}>abc</div>
    </>
  );
}

export default App;
