import React from 'react';

function RightImage(
    { imageURL,
        productName,
        ProductDescripton,
        learnmore
    }) {
    return (
        <div className='container'>
            <div className='row  align-items-center'>
                <div className="col-4 p-4 mt-4 ">
                    <h2>{productName}</h2>
                    <p>{ProductDescripton}</p>
                    <div>
                        <a href={learnmore}>Learn More</a>
                    </div>
                </div>
                <div className="col-2"></div>
                <div className="col-6 ">
                    <img src={imageURL} ></img>
                </div>
            </div>
        </div>
    );
}

export default RightImage;