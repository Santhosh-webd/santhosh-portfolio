import {
    DM_Sans,
    Noto_Sans,
    Playfair_Display,
    Poppins,
    Red_Hat_Display,
    Sora,
    Work_Sans
} from 'next/font/google';

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '600'], variable: '--font-poppins' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });
const sora = Sora({ subsets: ['latin'], variable: '--font-sora' });
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' });
const redHat = Red_Hat_Display({ subsets: ['latin'], variable: '--font-red-hat' });
const workSans = Work_Sans({ subsets: ['latin'], variable: '--font-work-sans' });
const notoSans = Noto_Sans({ subsets: ['latin'], variable: '--font-noto-sans' });

export const fontVariables = [poppins, playfair, sora, dmSans, redHat, workSans, notoSans]
    .map(font => font.variable)
    .join(' ');
