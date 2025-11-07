import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Results from "./Results";
import Detail from "./Detail";
import Sales from "./Sales";
import LayoutPublic from "../layout/LayoutPublic";

function Main() {
    return (
        <Router>
            <LayoutPublic>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/items" element={<Results />} />
                    <Route path="/item/:id" element={<Detail />} />
                    <Route path="/sales" element={<Sales />} />
                </Routes>
            </LayoutPublic>
        </Router>
    );
}

export default Main;
