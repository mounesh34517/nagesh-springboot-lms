import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import RightSidebar from "../components/RightSidebar";
import Footer from "../components/Footer";

function MainLayout({ children }) {

  return (
    <>
      <Header />

      <div className="container-fluid">

        <div className="row">

          <div className="col-md-2">

            <Sidebar />

          </div>

          <div className="col-md-8">

            {children}

          </div>

          <div className="col-md-2">

            <RightSidebar />

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default MainLayout;