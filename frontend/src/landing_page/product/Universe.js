import React from 'react';

function Universe() {
    return ( 
        <div className='container mt-5 '>
            <div className='row text-center'>
                <h2>The Zerodha Universe</h2>
                <p className='mt-3'>Extend your trading and investment experience even further with our partner platforms</p>
                <div className='col-4 p-3 mt-5'>
                    <img src='media/images/smallcaseLogo.png' alt=''></img>
                    <p className='text-small text-muted mt-3'>Thematic investing platform </p>
                </div>
                <div className='col-4 p-3 mt-5 '>
                    <img src='media/images/streakLogo.png' alt='' style={{ width: "55%", height: "auto" }}></img>
                    <p className='text-small text-muted mt-3'>Algo & strategy platform </p>
                </div>
                <div className='col-4 p-3 mt-5'>
                    <img src='media/images/dittoLogo.png' alt='' style={{ width: "45%", height: "auto" }}></img>
                    <p className='text-small text-muted mt-3'>Insurance </p>
                </div>
                <div className='col-4 p-3 mt-3'>
                    <img src='media/images/sensibullLogo.svg' alt='' style={{ width: "180px" }}></img>
                    <p className='text-small text-muted mt-3'>Options trading platform </p>
                </div>
                <div className='col-4 p-3 mt-3'>
                    <img src='media/images/goldenpiLogo.png' alt='' style={{width:"160px"}}></img>
                    <p className='text-small text-muted mt-3'>Bonds trading platform </p>
                </div>
                <div className='col-4 p-3 mt-3'>
                    <img src='media/images/zerodhaFundhouse.png' alt='' style={{width:"60%"}}></img>
                    <p className='text-small text-muted mt-3'>Asset management </p>
                </div>
                
            </div>
            <div className='row'>
                <div className='col-12 d-flex justify-content-center'>
                    <button className="p-2 btn btn-primary btn-lg mt-3 fs-5 mb-5 " style={{width:"20%", height:"auto"}}>Signup For Free</button>
                </div>
            </div>
        </div>
     );
}

export default Universe;