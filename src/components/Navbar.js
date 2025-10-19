import React from "react"

function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark" style={{ backgroundColor: '#2e7d32' }}>
            <div className="container d-flex justify-content-between align-items-center">
                <a className="navbar-brand fw-bold text-white" href="#">Multistream Ltd.</a>
                <div>
                    <a href="#why-use" className="btn btn-danger me-2">Why Use?</a>
                    <a href="#where-to-buy" className="btn btn-danger">Where to Buy</a>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;