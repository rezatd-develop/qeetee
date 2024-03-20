import ImageGallery from "@/src/components/imageGallery/ImageGallery";
import SocialBlackIcons from "@/src/components/social/SocialBlackIcons";
import ProductConfiguration from "./ProductConfiguration";

export default function ProductDetailPage() {
    return (
        <div className="row mx-0 justify-content-center align-items-center">
            <div className="col-12 col-lg-9 col-md-10 col-sm-12 my-4 d-flex justify-content-center row mx-0 flex-wrap">
                <div className="col-12 col-lg-6 col-md-6 col-sm-12 my-2">
                    <ImageGallery />
                </div>
                <div className="col-12 col-lg-6 col-md-6 col-sm-12">
                    <ProductConfiguration />
                </div>
            </div>
        </div>
    )
}
