import React from 'react';

function Hero() {
    return (
        <div className='container'>
            <div className='row mt-4 p-5 text-center mb-5 '>
                <h2>Prices</h2>
                <br></br>
                <h4 className='mt-3 text-muted'>Free equity investments and flat ₹20 intraday and F&O trades</h4>
            
            </div>
            <div className='row text-center border-top p-3'>
                <div className='col-4 mt-5'>
                    <img src='media/images/pricingEquity.svg' alt='' style={{width:"70%", height:"auto"}}></img>
                    <h2>Free equity delivery</h2>
                    <p className='text-muted'>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
                </div>
                <div className='col-4  mt-5'>
                    <img src='media/images/intradayTrades.svg' alt='' style={{width:"70%", height:"auto"}}></img>
                    <h2>Intraday and F&O trades</h2>
                    <p className='text-muted'>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
                </div>
                <div className='col-4  mt-5'>
                    <img src='media/images/pricingEquity.svg' alt='' style={{width:"70%", height:"auto"}}>
                    </img>
                    <h2>Free direct MF</h2>
                    <p className='text-muted'>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>

                </div>
            </div>
        </div>
      );
}

export default Hero;