import React from 'react';

function Stats() {
    return (
        <div className='container ' >
            <div className='row p-3'>
                <div className='col-6 p-5'>
                    <h2 className='mb-5 '>Trust with confidence</h2>
                    <div className='stats'>
                        
                        <h3 >Customer-first always</h3>
                        <p className='text-muted'>That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>
                    </div>
                    <div className='stats'>
                        
                        <h3>No spam or gimmicks</h3>
                        <p className='text-muted'>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. Our philosophies.</p>
                    </div>
                    <div className='stats'>
                        
                        <h3>The Zerodha universe</h3>
                        <p className='text-muted'>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
                    </div>
                    <div className='stats'>
                        
                        <h3>Do better with money</h3>
                        <p className='text-muted'>With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.</p>
                    </div>
                    

                </div>
                <div className='col-6 pt-5'>
                    <img src='media/images/ecosystem.png' alt='ecosystem' style={{width:"90%"}}></img>
                    <div className='d-flex justify-content-center gap-5'>
                        <a href='' className='me-5' style={{textDecoration:"none"}}>explore our products <i className="fa-solid fa-arrow-right"></i></a>
                        <a href='' style={{textDecoration:"none"}} >Try Kite Demo <i className="fa-solid fa-arrow-right"></i></a>
                    </div>
                </div>
            </div>
        </div>
      );
}

export default Stats;