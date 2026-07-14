import React from 'react';

function Hero() {
    return ( 
        <div className='container p-5'>
          <div className='row'>
               <div className='col text-center'>
                        <img src='media/images/homeHero.png' alt='heroimage' className='mb-5'style={{ width: "95%", height: "auto" }}
                        ></img>
                        <h1 className>
                         Invest in everything
                        </h1>
                        <p >
                         Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.
                        </p>
                       
  <button class="btn btn-primary btn-lg mt-3 fs-5 ">Signup For Free</button>
  

  


               </div>
          </div>
        </div>
     );
}

export default Hero;