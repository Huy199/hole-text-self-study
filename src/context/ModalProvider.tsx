import {
  createContext,
  useContext,
  useEffect,
  useState,
  type Dispatch,
  type ReactElement,
  type SetStateAction,
} from "react";

type ModalContextType = {
  setIsShow: Dispatch<SetStateAction<boolean>>;
  setContent: Dispatch<SetStateAction<ReactElement | null>>;
};

const ModalContext = createContext<ModalContextType>({
  setIsShow: (() => {}) as Dispatch<SetStateAction<boolean>>,
  setContent: (() => {}) as Dispatch<SetStateAction<ReactElement | null>>,
});
// eslint-disable-next-line react-refresh/only-export-components
export const useModalContext = () => {
  return useContext(ModalContext);
};

export default function ModalProvider({
  children,
}: {
  children: ReactElement;
}) {
  const [isShow, setIsShow] = useState<boolean>(false);
  const [content, setContent] = useState<ReactElement | null>(null);

  useEffect(() => {
    if (isShow) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isShow]);
  return (
    <ModalContext.Provider value={{ setIsShow, setContent }}>
      {children}
      {isShow && (
        <div className="fixed inset-0">
          <div
            className="absolute inset-0 bg-slate-600/60 items-center justify-center flex"
            onClick={() => setIsShow(false)}
          >
            {content ? (
              content
            ) : (
              <div className="bg-white p-4 rounded">Modal Content</div>
            )}
          </div>
        </div>
      )}
    </ModalContext.Provider>
  );
}
