import productImgOne from '../../files/images/products/product_detail_1.png';
import productImgTwo from '../../files/images/products/product_detail_2.png';
import productImgThree from '../../files/images/products/product_detail_3.png';
import productImgFour from '../../files/images/products/product_detail_4.png';

import './style.css'

export default function ImageGallery() {
    return (
        <div className="photo-gallery">
            <div className="container">
                <div className="intro">
                    <h2 className="text-center">Lightbox Gallery</h2>
                    <p className="text-center">Nunc luctus in metus eget fringilla. Aliquam sed justo ligula. Vestibulum nibh erat, pellentesque ut laoreet vitae. </p>
                </div>
                <div className="row photos">
                    <div className="col-sm-6 col-md-4 col-lg-3 item"><a href={productImgTwo.src} data-lightbox="photos"><img className="img-fluid" src={productImgTwo.src} /></a></div>
                    <div className="col-sm-6 col-md-4 col-lg-3 item"><a href={productImgTwo.src} data-lightbox="photos"><img className="img-fluid" src={productImgTwo.src} /></a></div>
                </div>
            </div>
        </div>
    )
}
