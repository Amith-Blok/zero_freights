import { PdfType } from '@/types/common'
import React from 'react'
import { QuotePdfDownloadBtn } from '../../_component/quote-pdf-download-btn'
import { QuoteTemplate } from '@/components/quote-output-template'
import {
  Offer,
  IgContainerDetailsType,
  IgContainerCost,
} from '@/models/offer/shared-types'
import { OfferSeaGaugeDataTable } from '@/components/data-table/offer-sea-gauge-data-table'
import { formatQuoteDate } from '@/lib/utils'

interface SeaOogComponentProps {
  offerId: string
  lineName: string
  subject: string
  offer: Offer & { user: { name: string; companyName: string } }
  containerDetails: IgContainerDetailsType
  totalCharges: IgContainerCost[]
  totalCost: number
  currency: 'INR' | 'USD'
  // Validity date of the selected line (same as "Valid Until" on the offer card)
  validTo?: string
}
export default async function SeaOogComponent({
  offerId,
  lineName,
  subject,
  offer,
  totalCharges,
  containerDetails,
  totalCost,
  currency,
  validTo,
}: SeaOogComponentProps) {
  const containerLabels = {
    ot2:
      (containerDetails?.ot2?.quantity ?? 0) > 0
        ? `OT20 x ${containerDetails.ot2?.quantity ?? 0}`
        : null,
    ot4:
      (containerDetails?.ot4?.quantity ?? 0) > 0
        ? `OT40 x ${containerDetails.ot4?.quantity ?? 0}`
        : null,
    fr2:
      (containerDetails?.fr2?.quantity ?? 0) > 0
        ? `FR20 x ${containerDetails.fr2?.quantity ?? 0}`
        : null,
    fr4:
      (containerDetails?.fr4?.quantity ?? 0) > 0
        ? `FR40 x ${containerDetails.fr4?.quantity ?? 0}`
        : null,
    fr5:
      (containerDetails?.fr5?.quantity ?? 0) > 0
        ? `FR45 x ${containerDetails.fr5?.quantity ?? 0}`
        : null,
  }
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-white">
      <div className="flex flex-col items-center justify-center">
        <QuotePdfDownloadBtn
          id={offerId}
          type={PdfType.CONFIRMED_QUOTE}
          lineName={lineName}
          currency={currency}
        />
        <div className="m-0 flex w-screen flex-col items-center border-2 border-slate-200 lg:m-5">
          <QuoteTemplate
            blok_quoteId={offer.blok_id}
            billTo={{
              name: offer.user.name ?? '',
              company: offer.user.companyName ?? '',
              address: offer.bill_to,
            }}
            validFrom={formatQuoteDate(offer.created_at)}
            validTo={formatQuoteDate(validTo)}
            placeOfSupply={offer.place_of_supply}
            shipTo={offer.bill_to}
            subject={subject}
            locations={offer.locations}
          >
            <OfferSeaGaugeDataTable
              data={totalCharges}
              containerLabels={containerLabels}
              grandTotal={totalCost}
              currency={currency}
            />
          </QuoteTemplate>
        </div>
      </div>
    </main>
  )
}
