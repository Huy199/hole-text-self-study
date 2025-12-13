import "@fontsource-variable/public-sans";

import { Suspense } from "react";
import { Outlet } from "react-router-dom";
export default function RootLayout() {
  return (
    <div>
      <Suspense>
        <Outlet />
      </Suspense>
    </div>
  );
}
