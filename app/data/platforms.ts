export interface PlatformItem {
    id: string;
    title: string;
    logoCountry?: string;
    country: string;
    flag?: string;
    targetProducts: string;
    logo: string;
    image: string;
    detailLink?: string;
    applyLink?: string;
}

export const platformsData: PlatformItem[] = [
    {
        id: 'amazon',
        title: 'Amazon',
        logoCountry: '/imgPlatform/logoCountry/usa-uk.png',
        country: 'ตลาดสหรัฐอเมริกา และ สหราชอาณาจักร',
        targetProducts: 'อาหาร / ผลไม้แปรรูป / เฟอร์นิเจอร์ / ของตกแต่งบ้าน / สุขภาพและ ความงาม',
        logo: '/imgPlatform/logo/amazon.png',
        image: '/imgPlatform/product/amazon.png',
    },
    {
        id: 'tmall',
        title: 'TMALL',
        logoCountry: '/imgPlatform/logoCountry/china.png',
        country: 'ตลาดจีน',
        targetProducts: 'อาหาร / ผลไม้ / ผลไม้แปรรูป / เครื่องดื่ม / สุขภาพและ ความงาม',
        logo: '/imgPlatform/logo/tmall.png',
        image: '/imgPlatform/product/tmall.png',
    },
    {
        id: 'shopee',
        title: 'Shopee',
        logoCountry: '/imgPlatform/logoCountry/singapore-malaysia-philippines.png',
        country: 'ตลาดสิงคโปร์ , มาเลเซีย , ฟิลิปปินส์',
        targetProducts: 'อาหาร / เครื่องดื่ม / ผลไม้แปรรูป (ฟิลิปปินส์) / สินค้าแฟชั่นไลฟ์สไตล์ / สุขภาพและความงาม',
        logo: '/imgPlatform/logo/shopee.png',
        image: '/imgPlatform/product/shopee.png',
    },
    {
        id: 'letstango',
        title: 'LetsTango',
        logoCountry: '/imgPlatform/logoCountry/uae.png',
        country: 'ตลาดสหรัฐอาหรับเอมิเรตส์',
        targetProducts: 'อาหารและเครื่องดื่ม / สุขภาพและความงาม / ผลไม้แปรรูป',
        logo: '/imgPlatform/logo/tango.png',
        image: '/imgPlatform/product/tango.png',
    },
    {
        id: 'weee',
        title: 'Weee!',
        logoCountry: '/imgPlatform/logoCountry/usa.png',
        country: 'ตลาดสหรัฐอเมริกา',
        targetProducts: 'อาหาร / เครื่องดื่ม',
        logo: '/imgPlatform/logo/weee.png',
        image: '/imgPlatform/product/weee.png',
    },
    {
        id: 'hktv-mall',
        title: 'HKTV mall',
        logoCountry: '/imgPlatform/logoCountry/hongkong.png',
        country: 'ตลาดฮ่องกง',
        targetProducts: 'อาหาร / เครื่องดื่ม / ผลไม้แปรรูป / สุขภาพและความงาม',
        logo: '/imgPlatform/logo/hktv.png',
        image: '/imgPlatform/product/hktv.png',
    },
    {
        id: 'future-treasure',
        title: 'Future Treasure',
        logoCountry: '/imgPlatform/logoCountry/usa-lifestyle.png',
        country: 'ตลาดสหรัฐอเมริกา',
        targetProducts: 'แฟชั่นและไลฟ์สไตล์ / ของตกแต่งบ้าน',
        logo: '/imgPlatform/logo/future.png',
        image: '/imgPlatform/product/future.png',
    },
    {
        id: 'bigbasket',
        title: 'BigBasket',
        logoCountry: '/imgPlatform/logoCountry/india.png',
        country: 'ตลาดอินเดีย',
        targetProducts: 'เครื่องดื่ม / ผลไม้',
        logo: '/imgPlatform/logo/bigbasket.png',
        image: '/imgPlatform/product/bigbasket.png',
    },
    {
        id: 'joybuy',
        title: 'Joybuy',
        logoCountry: '/imgPlatform/logoCountry/netherlands.png',
        country: 'ตลาดเนเธอร์แลนด์',
        targetProducts: 'อาหาร / เครื่องดื่ม',
        logo: '/imgPlatform/logo/joybuy.png',
        image: '/imgPlatform/product/joy.png',
    },
    {
        id: 'mfood',
        title: 'mFood',
        logoCountry: '/imgPlatform/logoCountry/macau.png',
        country: 'ตลาดมาเก๊า',
        targetProducts: 'อาหาร / เครื่องดื่ม / ผลไม้แปรรูป',
        logo: '/imgPlatform/logo/mfood.png',
        image: '/imgPlatform/product/mfood.png',
    },
    {
        id: 'pupu',
        title: 'PUPU',
        logoCountry: '/imgPlatform/logoCountry/china.png',
        country: 'ตลาดจีน',
        targetProducts: 'อาหาร / เครื่องดื่ม / ผลไม้ / ผลไม้แปรรูป / สุขภาพและความงาม',
        logo: '/imgPlatform/logo/pupu.png',
        image: '/imgPlatform/product/pupu.png',
    },
    {
        id: 'rakuten',
        title: 'RAKUTEN',
        logoCountry: '/imgPlatform/logoCountry/japan.png',
        country: 'ตลาดญี่ปุ่น',
        targetProducts: 'อาหาร / ผลไม้ / ผลไม้แปรรูป / สุขภาพและความงาม',
        logo: '/imgPlatform/logo/rakuten.png',
        image: '/imgPlatform/product/rakuten.png',
    },
    {
        id: 'tmall-global',
        title: 'Tmall Global',
        logoCountry: '/imgPlatform/logoCountry/china.png',
        country: 'ตลาดจีน',
        targetProducts: 'แฟชั่น / ไลฟ์สไตล์',
        logo: '/imgPlatform/logo/tmallglobal.png',
        image: '/imgPlatform/product/tmallglobal.png',
    },
];

