import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const MainLayout = ({
  children
}) => {

  return (

    <div className="min-h-screen bg-[#02140d]">

      <Navbar />

      {children}

      <Footer />

    </div>
  );
};

export default MainLayout;