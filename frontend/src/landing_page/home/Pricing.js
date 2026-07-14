import React from 'react';

function Pricing() {
    return ( 
        <div className='container'>
            <div className='row '>
                <div className='col-4 p-5'>
                    <h2 className='mb-3'>Unbeatable pricing</h2>
                    <p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>

                    <div className='d-flex'>
                        <a href='' className='me-5' style={{textDecoration:"none"}}>See Pricing <i className="fa-solid fa-arrow-right"></i></a>
                        
                    </div>
                </div>
                <div className='col-2'></div>
                <div className='col-6 p-5'>
                    <div className='row text-center '>
                        <div className='col border p-3'>
                            <h2 className='mb-3'>₹0</h2>
                            <p>Free equity delivery and<br></br> direct mutual funds</p>
                        </div>
                        <div className='col border  p-3'>
                            <h2 className='mb-3'>₹20</h2>
                            <p>Intraday and F&O</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Pricing;