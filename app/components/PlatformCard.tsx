'use client'

import type { PlatformItem } from '../data/platforms'

interface PlatformCardProps {
  item: PlatformItem
}

function PlatformCard({ item }: PlatformCardProps) {
  const marketBadgeColors: Record<string, string> = {
    amazon: '#14478E',
    tmall:'#DC2626',
    shopee: '#DC2626',
    letstango: '#52C0D1',
    weee:'#001BA5',
    hktvmall:'#1DC664',
    futuretreasure:'#001BA5',
    bigbasket:'#1DC664',
    joybuy:'#DC2626',
    mfood:'#FB6D19',
    pupu:'#1DC664',
    rakuten: '#ed1c24',
    tmallglobal:'#7C47DB',
  }

  const marketBadgeColor = marketBadgeColors[item.id]

  return (
    <article className="font-line overflow-hidden rounded-[10px] border border-[#292929] bg-[#1b1d1d] text-[#d8d4c8] shadow-[0_12px_30px_rgba(0,0,0,0.2)]">
      <div className="p-7 pb-6 sm:p-7">
        <div className="relative h-[118px] overflow-hidden rounded-[10px] bg-[#30302d]">
          <img
            src={item.imgProfile}
            alt={`${item.title} product showcase`}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="relative mt-12 pr-20">
          <span
            className="inline-flex rounded-[4px] px-2.5 py-1 text-[11px] font-bold leading-none text-white"
            style={{ backgroundColor: marketBadgeColor }}
          >
            {item.countryEg.join(', ')} MARKET
          </span>
          <h2 className="mt-2 text-[17px] font-bold leading-none text-[#dedbd4]">
            แพลตฟอร์ม: {item.title}
          </h2>
          <div className="mt-10 absolute -right-1 -top-9 flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-white shadow-sm">
            <img src={item.logo} alt={`${item.title} logo`} className="h-full w-full object-cover" />
          </div>
        </div>

        <div className="mt-9 border-b border-[#292b2a] pb-3 text-[12px] font-semibold leading-[1.45]">
          <h3 className="mb-1 text-[13px] font-bold text-[#ffda00]">ประเภทสินค้า</h3>
          <p>ประเภทสินค้า: {item.targetProducts}</p>
        </div>

        {item.qualifications && item.qualifications.length > 0 && (
          <div className="pt-3 text-[12px] font-semibold leading-[1.35]">
            <h3 className="mb-1 text-[13px] font-bold text-[#ffda00]">คุณสมบัติ</h3>
            <ul className="list-disc space-y-0.5 pl-5 text-[#D0C6AB]">
              {item.qualifications.map((qualification) => (
                <li key={qualification}>{qualification}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {item.productPresentation && item.productPresentation.length > 0 && (
        <div className="bg-[#104b91] px-7 py-7 text-white">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between sm:gap-5">
            <div className="min-w-0 flex-1">
              <h3 className="mb-4 text-[13px] font-bold text-[#ffda00]">↗ วิธีนำเสนอสินค้า</h3>
              <ol className="list-decimal space-y-1 pl-5 text-[12px] font-semibold leading-[1.4]">
                {item.productPresentation.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
            {item.qr && (
              <div className="flex shrink-0 items-center justify-center self-end bg-white p-2 sm:self-start">
                <img
                  src={item.qr}
                  alt={`${item.title} QR code`}
                  className="h-[74px] w-[74px] object-contain sm:h-[90px] sm:w-[90px]"
                />
              </div>
            )}
          </div>
          {item.note && <p className="mt-6 text-[9px] font-medium text-[#ffda00]">หมายเหตุ: {item.note}</p>}
        </div>
      )}
    </article>
  )
}

export default PlatformCard