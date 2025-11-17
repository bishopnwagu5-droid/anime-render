import { NavLink } from "react-router-dom"

function Home() {
    return(
        <>
        <div className="continer">
            <div className="banner-container">
                <div className="banner">
                    <h2>Anime Wiki</h2>
                    <link to="/anime">
                    <div className="btn">
                    View your favorite anime
                    </div>
                    </link>
                </div>
            </div>
        </div>
        </>
    );
}

export default Home;