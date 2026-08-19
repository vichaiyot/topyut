export interface PlatformItem {
    id: string;
    title: string;
    logoCountry?: string;
    country: string;
    countryEg: string[];
    flag?: string;
    targetProducts: string;
    logo: string;
    image: string;
    detailLink?: string;
    applyLink?: string;
    qualifications?: string[];
    productPresentation?: string[];
    note?: string; 
    qr?:string;
    imgProfile:string;
}
export const platformsData: PlatformItem[] = [
    {
        id: 'amazon',
        title: 'Amazon',
        logoCountry: '/imgPlatform/logoCountry/usa-uk.png',
        country: 'ตลาดสหรัฐอเมริกา และ สหราชอาณาจักร',
        countryEg: ['USA', 'UK'],
        targetProducts: 'อาหาร / ผลไม้แปรรูป / เฟอร์นิเจอร์ / ของตกแต่งบ้าน / สุขภาพและ ความงาม',
        logo: '/imgPlatform/logo/amazon.png',
        image: '/imgPlatform/product/amazon.png',
         qualifications: [
        "เป็นนิติบุคคล",
        "เป็นสมาชิกกรมส่งเสริมการค้าระหว่างประเทศ หรือเป็นสมาชิก ThaiTrade.com",
        "จดทะเบียนโรงงานหรือมีโรงงานเครือข่ายตนเอง",
        "มีประสบการณ์การส่งออกแล้ว",
        "มีหนังสือการรับรองมาตรฐานสินค้าที่เกี่ยวข้อง เช่น GMP, HACCP",
        "หากเป็นสินค้าอาหาร โรงงานหรือโรงงานเครือข่ายต้องได้ขึ้นทะเบียน US FDA"
        ],
        productPresentation: [
        "เข้าสู่กระบวนการเจรจาธุรกิจกับผู้แทนแพลตฟอร์ม (กรมมีจัดกิจกรรม Online Business Matching ให้)",
        "แจ้งความประสงค์เข้าร่วมร้าน TOPTHAI ทาง digitalnet@ditp.go.th",
        "ทาง Service Provider Network (SPN) หรือผู้จัดการร้านค้า จะเป็นผู้พิจารณาคัดเลือกสินค้าขึ้นขาย",
        "เมื่อได้รับคัดเลือกผู้ประกอบการไทยจะส่งสินค้าไปจัดเก็บ ณ คลังสินค้าของ Amazon ในสหรัฐอเมริกา,อังกฤษ และญี่ปุ่น",
        "ทาง SPN จะเป็นผู้ขายสินค้าไปยังลูกค้าปลายทาง"
        ],
        note: "มีค่าใช้จ่ายด้านการจัดเก็บสินค้า ค่าส่งสินค้ารวมถึงค่าใช้จ่ายอื่น ๆ ที่อาจเกิดขึ้น",
        imgProfile:'/imgPlatform/imgCard/profile/amazon.png',
        detailLink:'https://www.amazon.com/stores/page/7D209793-476E-4032-9B4D-F6CB48B15CEA'
    },


    {
        id: 'tmall',
        title: 'TMALL',
        logoCountry: '/imgPlatform/logoCountry/china.png',
        country: 'ตลาดจีน',
        countryEg: ['CHINA'],
         
        targetProducts: 'อาหาร / ผลไม้ / ผลไม้แปรรูป / เครื่องดื่ม / สุขภาพและ ความงาม',
        logo: '/imgPlatform/logo/tmall.png',
        image: '/imgPlatform/product/tmall.png',
         qualifications: [
        "เป็นนิติบุคคล",
        "เป็นสมาชิกกรมส่งเสริมการค้าระหว่างประเทศ หรือเป็นสมาชิก ThaiTrade.com",
        "สินค้าอาหารและเครื่องดื่มที่ได้รับ อย. และ Trade Mark ในประเทศไทย",
        "ผ่านการขึ้นทะเบียนผู้ผลิต GACC ของจีน",
        "สินค้าควรมีวางจำหน่ายในจีนแล้ว",
        "สินค้าควรมี Trade Mark ในจีน"
    ],
    productPresentation: [
        "เข้าร่วมเจรจาธุรกิจกับผู้แทนแพลตฟอร์ม (กรมฯ มีจัดกิจกรรม Online Business Matching ให้)",
    "ผู้จัดการร้านค้าเป็นผู้พิจารณาซื้อสินค้าไปวางจำหน่ายบนแพลตฟอร์ม",
    "ผู้ประกอบการไทยส่งสินค้าไปที่ท่าเรือในประเทศไทยที่กำหนด"
    ],
    imgProfile:'/imgPlatform/imgCard/profile/tmall.png',
    detailLink:'https://taiguoshipin.m.tmall.com/?ajson=1&parentCatId=0'
    
    },


    {
        id: 'shopee',
        title: 'Shopee',
        logoCountry: '/imgPlatform/logoCountry/singapore-malaysia-philippines.png',
        country: 'ตลาดสิงคโปร์ , มาเลเซีย , ฟิลิปปินส์',
        targetProducts: 'อาหาร / เครื่องดื่ม / ผลไม้แปรรูป (ฟิลิปปินส์) / สินค้าแฟชั่นไลฟ์สไตล์ / สุขภาพและความงาม',
        logo: '/imgPlatform/logo/shopee.png',
        image: '/imgPlatform/product/shopee.png',
        countryEg: ['SINGAPORE', 'MALAYSIA', 'PHILIPPINES'],
        qualifications: [
        "เป็นนิติบุคคล",
    "เป็นสมาชิกกรมส่งเสริมการค้าระหว่างประเทศ หรือเป็นสมาชิก ThaiTrade.com",
    "ต้องมีรูปหน้าร้านบน Shopee และสามารถบริหารจัดการร้านค้าได้เอง",
    "ผ่านเกณฑ์การเข้าร่วมโปรแกรม SIP ของ Shopee"
    ],
    productPresentation: [
         "เข้าร่วมเจรจาธุรกิจกับผู้แทนแพลตฟอร์ม (Online Business Matching)",
    "แจ้งความประสงค์เข้าร่วมร้าน TOPTHAI ทาง digitalnet@ditp.go.th",
    "สำหรับวิธีขึ้นขายสินค้าสามารถดูรายละเอียดเพิ่มเติมได้ทาง QR Code"
    ],
    qr:'/imgPlatform/imgCard/qr/Qr.png',
    imgProfile:'/imgPlatform/imgCard/profile/shopee.png',
    detailLink:'https://shopee.co.th/m/topthai'
    },


    {
        id: 'letstango',
        title: 'LetsTango',
        logoCountry: '/imgPlatform/logoCountry/uae.png',
        country: 'ตลาดสหรัฐอาหรับเอมิเรตส์',
        countryEg: ['UAE'],
        targetProducts: 'อาหารและเครื่องดื่ม / สุขภาพและความงาม / ผลไม้แปรรูป',
        logo: '/imgPlatform/logo/tango.png',
        image: '/imgPlatform/product/tango.png',
        qualifications: [
       "เป็นนิติบุคคล",
    "เป็นสมาชิกกรมส่งเสริมการค้าระหว่างประเทศ หรือเป็นสมาชิก ThaiTrade.com"
    ],
    productPresentation: [
       "เข้าร่วมเจรจาธุรกิจกับผู้แทนแพลตฟอร์ม (กรมฯ มีจัดกิจกรรม Online Business Matching ให้) หรือผู้ประกอบการสมัครเป็น International Seller โดยตรงกับทางแพลตฟอร์มและแจ้งความประสงค์เข้าร่วมโครงการ TOPTHAI ได้ทาง digitalnet@ditp.go.th",
    "ฝ่ายจัดซื้อของแพลตฟอร์มจะเป็นผู้คัดเลือกสินค้าขึ้นขาย"
    ],
    imgProfile:'/imgPlatform/imgCard/profile/tango.png',
    detailLink:'https://www.letstango.com/collections/letsgothai?srsltid=AfmBOorIt2wDtfMQarxgTHhjK-R9wXuAyHQr-n_3aS7_AEJXzlgEy0k9'
    
    },


    {
        id: 'weee',
        title: 'Weee!',
        logoCountry: '/imgPlatform/logoCountry/usa.png',
        country: 'ตลาดสหรัฐอเมริกา',
        countryEg: ['USA'],
        targetProducts: 'อาหาร / เครื่องดื่ม',
        logo: '/imgPlatform/logo/weee.png',
        image: '/imgPlatform/product/weee.png',
        qualifications: [
        "เป็นนิติบุคคล",
    "เป็นสมาชิกกรมส่งเสริมการค้าระหว่างประเทศ หรือเป็นสมาชิก ThaiTrade.com"
    ],
    productPresentation: [
    "เข้าร่วมเจรจาธุรกิจกับผู้แทนแพลตฟอร์ม (กรมฯ มีจัดกิจกรรม Online Business Matching ให้) หรือผู้ประกอบการสมัครเป็น International Seller โดยตรงกับทางแพลตฟอร์มและแจ้งความประสงค์เข้าร่วมโครงการ TOPTHAI ได้ทาง digitalnet@ditp.go.th",
    "ฝ่ายจัดซื้อของแพลตฟอร์มจะเป็นผู้คัดเลือกสินค้าขึ้นขาย"
    ],
    imgProfile:'/imgPlatform/imgCard/profile/weee.png'
    
    },


    {
        id: 'hktvmall',
        title: 'HKTV mall',
        logoCountry: '/imgPlatform/logoCountry/hongkong.png',
        country: 'ตลาดฮ่องกง',
        countryEg: ['HONG KONG'], 
        targetProducts: 'อาหาร / เครื่องดื่ม / ผลไม้แปรรูป / สุขภาพและความงาม',
        logo: '/imgPlatform/logo/hktv.png',
        image: '/imgPlatform/product/hktv.png',
        qualifications: [
       "เป็นนิติบุคคล",
    "เป็นสมาชิกกรมส่งเสริมการค้าระหว่างประเทศ หรือเป็นสมาชิก ThaiTrade.com"
    ],
    productPresentation: [
        "เข้าร่วมเจรจาธุรกิจกับผู้แทนแพลตฟอร์ม (กรมฯ มีจัดกิจกรรม Online Business Matching ให้) หรือผู้ประกอบการสมัครเป็น International Seller โดยตรงกับทางแพลตฟอร์มและแจ้งความประสงค์เข้าร่วมโครงการ TOPTHAI ได้ทาง digitalnet@ditp.go.th",
    "ฝ่ายจัดซื้อของแพลตฟอร์มจะเป็นผู้คัดเลือกสินค้าขึ้นขาย"
    ],
    imgProfile:'/imgPlatform/imgCard/profile/hktv.png'

    },


    {
        id: 'futuretreasure',
        title: 'Future Treasure',
        logoCountry: '/imgPlatform/logoCountry/usa-lifestyle.png',
        country: 'ตลาดสหรัฐอเมริกา',
        countryEg: ['USA'],
        targetProducts: 'แฟชั่นและไลฟ์สไตล์ / ของตกแต่งบ้าน',
        logo: '/imgPlatform/logo/future.png',
        image: '/imgPlatform/product/future.png',
        qualifications: [
         "เป็นนิติบุคคล",
    "เป็นสมาชิกกรมส่งเสริมการค้าระหว่างประเทศ หรือเป็นสมาชิก ThaiTrade.com"
    ],
    productPresentation: [
        "เข้าร่วมเจรจาธุรกิจกับผู้แทนแพลตฟอร์ม (กรมฯ มีจัดกิจกรรม Online Business Matching ให้) หรือผู้ประกอบการสมัครเป็น International Seller โดยตรงกับทางแพลตฟอร์มและแจ้งความประสงค์เข้าร่วมโครงการ TOPTHAI ได้ทาง digitalnet@ditp.go.th",
    "ฝ่ายจัดซื้อของแพลตฟอร์มจะเป็นผู้คัดเลือกสินค้าขึ้นขาย"
    ],
    imgProfile:'/imgPlatform/imgCard/profile/future.png'

    },

    {
        id: 'bigbasket',
        title: 'BigBasket',
        logoCountry: '/imgPlatform/logoCountry/india.png',
        country: 'ตลาดอินเดีย',
        countryEg: ['INDIA'],
        targetProducts: 'เครื่องดื่ม / ผลไม้',
        logo: '/imgPlatform/logo/bigbasket.png',
        image: '/imgPlatform/product/bigbasket.png',
        qualifications: [
        "เป็นนิติบุคคล",
    "เป็นสมาชิกกรมส่งเสริมการค้าระหว่างประเทศ หรือเป็นสมาชิก ThaiTrade.com"
    ],
    productPresentation: [
         "เข้าร่วมเจรจาธุรกิจกับผู้แทนแพลตฟอร์ม (กรมฯ มีจัดกิจกรรม Online Business Matching ให้) หรือผู้ประกอบการสมัครเป็น International Seller โดยตรงกับทางแพลตฟอร์มและแจ้งความประสงค์เข้าร่วมโครงการ TOPTHAI ได้ทาง digitalnet@ditp.go.th",
    "ฝ่ายจัดซื้อของแพลตฟอร์มจะเป็นผู้คัดเลือกสินค้าขึ้นขาย"
    ],
    imgProfile:'/imgPlatform/imgCard/profile/bigbasket.png'
    
    },

    {
        id: 'joybuy',
        title: 'Joybuy',
        logoCountry: '/imgPlatform/logoCountry/netherlands.png',
        country: 'ตลาดเนเธอร์แลนด์',
        countryEg: ['NETHERLANDS'],
        targetProducts: 'อาหาร / เครื่องดื่ม',
        logo: '/imgPlatform/logo/joybuy.png',
        image: '/imgPlatform/product/joy.png',
        qualifications: [
       "เป็นนิติบุคคล",
    "เป็นสมาชิกกรมส่งเสริมการค้าระหว่างประเทศ หรือเป็นสมาชิก ThaiTrade.com"
    ],
    productPresentation: [
         "ผู้ประกอบการลงทะเบียนแสดงความสนใจเข้าร่วมแพลตฟอร์ม JOYBUY ผ่านทาง digitalnet@ditp.go.th",
    "ผู้นำเข้าพิจารณาคัดเลือกสินค้าตามคุณสมบัติและเงื่อนไขที่แพลตฟอร์มกำหนด",
    "กรมฯ โดย TOPTHAI จัดกิจกรรมเจรจาธุรกิจออนไลน์ (Online Business Matching: OBM) ระหว่างผู้นำเข้าและผู้ประกอบการที่ผ่านการคัดเลือก"
    ],
    imgProfile:'/imgPlatform/imgCard/profile/joybuy.png'
    
    },

    {
        id: 'mfood',
        title: 'mFood',
        logoCountry: '/imgPlatform/logoCountry/macau.png',
        country: 'ตลาดมาเก๊า',
        countryEg: ['MACAU'],
        targetProducts: 'อาหาร / เครื่องดื่ม / ผลไม้แปรรูป',
        logo: '/imgPlatform/logo/mfood.png',
        image: '/imgPlatform/product/mfood.png',
        qualifications: [
        "เป็นนิติบุคคล",
    "เป็นสมาชิกกรมส่งเสริมการค้าระหว่างประเทศ หรือเป็นสมาชิก ThaiTrade.com"
    ],
    productPresentation: [
         "เข้าร่วมเจรจาธุรกิจกับผู้แทนแพลตฟอร์ม (กรมฯ มีจัดกิจกรรม Online Business Matching ให้) หรือผู้ประกอบการสมัครเป็น International Seller โดยตรงกับทางแพลตฟอร์มและแจ้งความประสงค์เข้าร่วมโครงการ TOPTHAI ได้ทาง digitalnet@ditp.go.th",
    "ฝ่ายจัดซื้อของแพลตฟอร์มจะเป็นผู้คัดเลือกสินค้าขึ้นขาย"
    ],
    imgProfile:'/imgPlatform/imgCard/profile/mfood.png'
    
    },

    {
        id: 'pupu',
        title: 'PUPU',
        logoCountry: '/imgPlatform/logoCountry/china.png',
        country: 'ตลาดจีน',
        countryEg: ['CHINA'],
        targetProducts: 'อาหาร / เครื่องดื่ม / ผลไม้ / ผลไม้แปรรูป / สุขภาพและความงาม',
        logo: '/imgPlatform/logo/pupu.png',
        image: '/imgPlatform/product/pupu.png',
        qualifications: [
       "เป็นนิติบุคคล",
    "เป็นสมาชิกกรมส่งเสริมการค้าระหว่างประเทศ หรือเป็นสมาชิก ThaiTrade.com"
    ],
    productPresentation: [
       "เข้าร่วมเจรจาธุรกิจกับผู้แทนแพลตฟอร์ม (กรมฯ มีจัดกิจกรรม Online Business Matching ให้) หรือผู้ประกอบการสมัครเป็น International Seller โดยตรงกับทางแพลตฟอร์มและแจ้งความประสงค์เข้าร่วมโครงการ TOPTHAI ได้ทาง digitalnet@ditp.go.th",
    "ฝ่ายจัดซื้อของแพลตฟอร์มจะเป็นผู้คัดเลือกสินค้าขึ้นขาย"
    ],
    imgProfile:'/imgPlatform/imgCard/profile/pupu.png'
    
    },

    {
        id: 'rakuten',
        title: 'RAKUTEN',
        logoCountry: '/imgPlatform/logoCountry/japan.png',
        country: 'ตลาดญี่ปุ่น',
        countryEg: ['JAPAN'],
        targetProducts: 'อาหาร / ผลไม้ / ผลไม้แปรรูป / สุขภาพและความงาม',
        logo: '/imgPlatform/logo/rakuten.png',
        image: '/imgPlatform/product/rakuten.png',
        qualifications: [
         "เป็นนิติบุคคล",
    "เป็นสมาชิกกรมส่งเสริมการค้าระหว่างประเทศ หรือเป็นสมาชิก ThaiTrade.com"
        ],
        productPresentation: [
       "เข้าร่วมเจรจาธุรกิจกับผู้แทนแพลตฟอร์ม (กรมฯ มีจัดกิจกรรม Online Business Matching ให้) หรือผู้ประกอบการสมัครเป็น International Seller โดยตรงกับทางแพลตฟอร์มและแจ้งความประสงค์เข้าร่วมโครงการ TOPTHAI ได้ทาง digitalnet@ditp.go.th",
    "ฝ่ายจัดซื้อของแพลตฟอร์มจะเป็นผู้คัดเลือกสินค้าขึ้นขาย"
    ],
   imgProfile:'/imgPlatform/imgCard/profile/rakuten.png'
    
    },

    {
        id: 'tmallglobal',
        title: 'Tmall Global',
        logoCountry: '/imgPlatform/logoCountry/china.png',
        country: 'ตลาดจีน',
        countryEg: ['CHINA'],
        targetProducts: 'แฟชั่น / ไลฟ์สไตล์',
        logo: '/imgPlatform/logo/tmallglobal.png',
        image: '/imgPlatform/product/tmallglobal.png',
        qualifications: [
        "เป็นนิติบุคคลที่จดทะเบียนการค้าในประเทศ (ระบุเลขนิติบุคคล 13 หลัก) หรือเป็นบุคคลธรรมดา (ระบุเลขบัตรประชาชน) ที่ดำเนินธุรกิจภายใต้แบรนด์สินค้าของตนเอง",
    "เป็นสินค้ากลุ่มแฟชั่น (MENSWEAR, WOMENSWEAR, BAG, SHOES etc.) กลุ่มไลฟ์สไตล์ (JEWELRY, HOME DECORATIVE ITEM, LIFESTYLE)",
    "มีการจดเครื่องหมายการค้า Trademark แล้ว (ในประเทศ หรือต่างประเทศ)",
    "มีช่องทางประชาสัมพันธ์แบรนด์ในตลาดจีน เช่น WeChat หรือ Xiaohongshu (Rednote)",
    "มีประสบการณ์ในการขนส่งสินค้าออนไลน์",
    "ไม่มีประวัติเสียหายในการร่วมกิจกรรมกับกรม",
    "ยินดีเข้าร่วมกิจกรรมโดยเป็นไปตามข้อกำหนดของกรมส่งเสริมการค้าระหว่างประเทศ"
        ],
        productPresentation: [
       "เข้าร่วมเจรจาธุรกิจกับผู้แทนแพลตฟอร์ม (กรมฯ มีจัดกิจกรรม Online Business Matching ให้) หรือผู้ประกอบการสมัครเป็น International Seller โดยตรงกับทางแพลตฟอร์มและแจ้งความประสงค์ขึ้นขายสินค้าบนร้าน Thai Fashion Overseas Flagship Store ได้ทาง thaitcshanghai@ditp.go.th",
    "ผู้บริหารจัดการร้านพิจารณาคัดเลือกสินค้าไปวางจำหน่ายบนแพลตฟอร์ม"
    ],
    note: "มีค่าใช้จ่ายด้านการจัดเก็บสินค้า ค่าส่งสินค้ารวมถึงค่าใช้จ่ายอื่น ๆ ที่อาจเกิดขึ้น",
    imgProfile:'/imgPlatform/imgCard/profile/tmallglobal.png'
    
    },
];

