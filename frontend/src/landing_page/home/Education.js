import React from 'react';

function Education() {
    return ( 
        <div className='container '>
            <div className='row mt-4'>
                <div className='col-6'>
                   <img src='media\images\education.svg' alt='education' style={{width:"75%"}}></img>
                </div>
                <div className='col-6 mt-5'>
                    <h2 className='mb-3 fs-3'>Free and open market education</h2>
                    <p className='text-muted'>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                    <div className='d-flex'>
                        <a href='' className='me-5 mb-3' style={{textDecoration:"none"}}>Varsity <i className="fa-solid fa-arrow-right"></i></a>
                        
                    </div>
                    <p className='text-muted'>TradingQ&A, the most active trading and investment community in India for all your market related queries.
                    </p>
                    <div className='d-flex'>
                        <a href='' className='me-5' style={{textDecoration:"none"}}>TradingQ&A <i className="fa-solid fa-arrow-right"></i></a>
                        
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Education;