// /components/Layout.jsx
import React from "react";
import useWindowSize from "../hooks/useWindowSize";

const Layout = ({ children }) => {
  const { width } = useWindowSize();
  const isMobile = width < 768;

  return (
    <div className={isMobile ? "layout-mobile" : "layout-desktop"}>
      {children}
    </div>
  );
};

export default Layout;
