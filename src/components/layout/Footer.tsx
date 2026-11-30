import Image from 'next/image';

import copyright from '@/assets/images/footer/copyright.png';
import instagram from '@/assets/images/footer/instagram.png';
import linkedin from '@/assets/images/footer/linkedin.png';
import x from '@/assets/images/footer/x.png';

export function Footer() {
    return (
        <footer className="mainfooterdiv">
            <div className="copyrightsdiv">
                <Image src={copyright} alt="Copyright" />
                <h4>Santhosh. All Rights Reserved</h4>
            </div>
            <div className="centerimgfooter">
                <Image src={instagram} alt="Instagram" />
                <Image src={x} alt="X" />
                <Image src={linkedin} alt="LinkedIn" />
            </div>
            <div className="policyfooter">
                <h4>Privacy Policy</h4>
                <div className="circle" />
                <h4>Refund Policy</h4>
            </div>
        </footer>
    );
}
