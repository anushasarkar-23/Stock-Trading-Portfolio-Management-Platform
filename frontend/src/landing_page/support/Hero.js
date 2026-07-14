import React from 'react';

function Hero() {
    return (
        <section className='container-fluid' id='HeroSupport'>
            <div className=' pt-5 pb-5 px-3 ' id='supportWrapper'>
                <h3 >Support Portal</h3>
                <a href=''>Track Tickets</a>
            </div>
            <div className=' row row pt-0 px-5 pb-5 ' >
                <div className=' col col pt-0 px-5 ' >
                    <h3>Search for an answer or browse help topics to create a ticket</h3>
                    <input placeholder='Eg: how do i activate F&O, why is my order getting rejected..' className='mb-2'/>
                    <br/>
                    <a href='' className='me-3'>Track segment activation</a>
                    <a href='' className='me-3'>Track account opening</a>
                    <a href='' className='me-3'>Intraday margins</a>
                    <br></br>
                    <a href='' className='me-3'>Kite user manual</a>
                </div>
                <div className=' col pt-0 px-5' >
                    <h3>Featured</h3>
                    <ol>
                        <li className='mb-2'>
                            <a href=''>Current Takeovers and Delisting - January 2024</a>
                        </li>
                        <li>
                            <a href=''>Latest Intraday leverages - MIS & CO</a>
                        </li>
                        
                    </ol>
                    
                </div>
            </div>
        </section>
    );
}

export default Hero;