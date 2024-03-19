import Image from 'next/image';

import productImgOne from '../../files/images/products/product_detail_1.png';
import productImgTwo from '../../files/images/products/product_detail_2.png';
import ProductImageThree from '../../files/images/products/product_detail_3.png';
import ProductImageFour from '../../files/images/products/product_detail_4.png';

export default function ImageGallery() {
    return (
        <div>
            <Image className='m-1' width={450} src={productImgOne} />
            <div className='d-flexjustify-content-start'>
                <Image className='m-1' width={130} src={productImgTwo} />
                <Image className='m-1' width={130} src={ProductImageThree} />
                <Image className='m-1' width={130} src={ProductImageFour} />
            </div>
        </div>
    )
}
