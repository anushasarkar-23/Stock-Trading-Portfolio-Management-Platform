import React from 'react';

import Hero from './Hero';
import LeftImage from './LeftImage';
import RightImage from './RightImage';
import Universe from './Universe';


function ProductPage() {
    return ( 
        <>
        
        <Hero/>
        <LeftImage
        imageURL="media/images/kite.png"
        productName="Kite"
        ProductDescripton="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
        
        GooglePlay=""
        Appstore/>
        <RightImage
        productName="Console"
        ProductDescripton="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
        learnmore=""
        imageURL="media/images/console.png"
    
        />
        <LeftImage
        imageURL="media/images/coin.png"
        productName="Coin"
        ProductDescripton="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
        
        GooglePlay=""
        Appstore/>
        
        <RightImage
        productName="Kite Connect API"
        ProductDescripton="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
        learnmore=""
        imageURL="media/images/kiteconnect.png"/>
        <LeftImage
        imageURL="media/images/varsity.png"
        productName="Varsity mobile"
        ProductDescripton="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
    
        GooglePlay=""
        Appstore/>
        <h5 className='text-center text-muted p-5 mt-3'>Want to know more about our technology stack? Check out the Zerodha.tech blog.</h5>
        <Universe/>
        </>
        
     );
}

export default ProductPage;