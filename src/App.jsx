import { RouterProvider } from "react-router";
import "./App.css";

import "leaflet/dist/leaflet.css";

import router from "./router";
import { Toaster } from "sonner";

function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          classNames: {
            toast:
              "w-full min-[360px]:w-77! sm:w-89! p-3! md:p-4! font-IRANSansX-Medium",
            title: "text-xs lg:text-sm",
          },
        }}
      />
      <RouterProvider router={router} />
    </>
  );
}

export default App;
