import Image from "next/image";
import divider from '../../files/images/elements/horizontal-divider.png';
import CircleButton from "@/src/components/button/CircleButton";

import google from '../../files/images/icons/google.png';
import facebook from '../../files/images/icons/facebook.png';
import apple from '../../files/images/icons/apple.png';

export default function SignInMethods() {
    return (
        <div className="d-flex justify-content-center align-items-center flex-column">
            <div className="d-flex justify-content-center align-items-center mt-4">
                <Image className="mx-2" width={120} src={divider} />
                <span className="light-text-color font-size-750">OR</span>
                <Image className="mx-2" width={120} src={divider} />
            </div>
            <div className="d-flex justify-content-center mt-4">
                <CircleButton>
                    <Image width={26} src={google} />
                </CircleButton>
                <CircleButton>
                    <Image width={26} src={facebook} />
                </CircleButton>
                <CircleButton>
                    <Image width={26} src={apple} />
                </CircleButton>
            </div>
            <div className="d-flex justify-content-center align-items-center  mt-3">
                <div className="light-text-color font-size-750 prompt-font me-2">If an already account?</div>
                <div className="font-size-875 pink-color prompt-font">Sign In</div>
            </div>
        </div>
    )
}
