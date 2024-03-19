import ImageGallery from "@/src/components/imageGallery/ImageGallery";
import SocialBlackIcons from "@/src/components/social/SocialBlackIcons";
import ProductConfiguration from "./ProductConfiguration";

export default function ProductDetailPage() {
    return (
        <div className="row mx-0 justify-content-center align-items-center">
            <div className="col-12 col-lg-8 col-md-8 col-sm-12 my-4 d-flex row mx-0">
                <div className="col-1">
                    <SocialBlackIcons containerClassName='flex-row flex-lg-column flex-md-column flex-sm-row' />
                </div>
                <div className="col-6">
                    <ImageGallery />
                </div>
                <div className="col-5">
                    <ProductConfiguration />
                </div>
            </div>
        </div>
    )
}
