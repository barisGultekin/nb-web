import React from "react";
import "./Home.scss";

import Header from "./components/Header/Header";
import Footer from "../../components/Footer/Footer.jsx";

function Home() {
    return (
        <div className="Home">
           <Header />
           <Footer />
        </div>
    );
}

export default Home;
