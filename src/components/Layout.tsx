import { Outlet } from "react-router-dom";
import Header from "../components/project/home/Header";

const Layout = () => {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
};

export default Layout;