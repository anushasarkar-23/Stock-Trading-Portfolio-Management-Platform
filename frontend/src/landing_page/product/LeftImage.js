import React from "react";

function LeftImage(
    {imageURL,
    productName,
    ProductDescripton,
    GooglePlay,
    Appstore}) {
    return (  
        <div className="container">
            <div className="row">
                <div className="col-6 p-3">
                    <img src={imageURL} ></img>
                </div>
                <div className="col-2"></div>
                <div className="col-4 p-4 mt-4 ">
                    <h2>{productName}</h2>
                    <p>{ProductDescripton}</p>
                    

                    <div className="mt-5 mb-3" >
                        <a href={GooglePlay} ><img src="media/images/googlePlayBadge.svg"></img></a>
                        <a href={Appstore} style={{marginLeft:"20px"}}><img src="media/images/appstoreBadge.svg"></img></a>
                    </div>
                </div>
            </div>
        </div>
        
    );
}

export default LeftImage;