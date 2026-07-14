import React from 'react';
import { Link } from 'react-router-dom';

function NavBar() {
    return (

        <nav class="navbar navbar-expand-lg border-bottom" style={{ backgroundColor: "#fff" }}>
            <div class="container p-2">
                <Link class="navbar-brand" to={"/"}>
                    <img src='/media/images/logo.svg' alt='logo' style={{ width: "30%" }}></img>
                </Link>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarSupportedContent">

                    <form class="d-flex" role="search">
                        <ul class="navbar-nav  mb-lg-0">
                            <li class="nav-item">
                                <Link class="nav-link active"  to={"/signup"}>Signup</Link>
                            </li>
                            <li class="nav-item">
                                <Link class="nav-link active"  to={"/About"}>About</Link>
                            </li>
                            <li class="nav-item">
                                <Link class="nav-link active"  to={"/Product"}>Product</Link>
                            </li>
                            <li class="nav-item">
                                <Link class="nav-link active"  to={"/Pricing"}>Pricing</Link>
                            </li>
                            <li class="nav-item">
                                <Link class="nav-link active"  to={"/Support"}>Support</Link>
                            </li>
                            <li class="nav-item ">
                                <a class="nav-link active" href="#">
                                    <i class="fa-solid fa-bars"></i>
                                </a>
                            </li>

                        </ul>
                    </form>
                </div>
            </div>
        </nav>

    );
}

export default NavBar;