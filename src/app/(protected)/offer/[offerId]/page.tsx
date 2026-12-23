import { CardWrapper } from '@/components/shared/card-wrapper'
import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { getOfferById } from '@/data/offer/offer'
import { notFound } from 'next/navigation'
import { SeaFclComp } from './_component/sea-fcl-comp'
import WarehouseComp from './_component/warehouse-comp'
import LandComp from './_component/land-comp'
import AirComp from './_component/air-comp'
import SeaLclComp from './_component/sea-lcl-comp'
import { SeaDGComp } from './_component/sea-dg-comp'
import { SeaRFComp } from './_component/sea-rf-comp'
import { SeaIgComp } from './_component/sea-ig-comp'
import { SeaOogComp } from './_component/sea-oog-comp'

export default async function OfferPage(props: {
  params: Promise<{ offerId: string }>
}) {
  const param = await props.params
  const id = param.offerId

  return (
    <div className="flex w-full items-center justify-center bg-transparent">
      <CardWrapper
        cardTitle="Offers"
        cardDescription={`Secure the finest rates available from the industry's premier
      logistics providers.`}
        titleClass="text-2xl"
        cardClass="my-5 md:m-5 w-full min-h-screen bg-white bg-opacity-95"
      >
        <OfferComp id={id} />
      </CardWrapper>
    </div>
  )
}

const OfferComp = async ({ id }: { id: string }) => {
  // A wrong or deleted quote ID shows the "not found" page instead of a crash
  const offers = await getOfferById(id).catch(() => null)
  if (!offers) return notFound()
  // Edit shipment details: for now only for Ocean FCL offers
  const canEdit = Boolean(offers) // now every quote type can be edited
  return (
    <>
      {canEdit && (
        <div className="mb-4 flex justify-end">
          <Button
            asChild
            className="bg-green-600 text-white hover:bg-green-500"
          >
            <Link href={`/get-rates?offerId=${id}`}>
              Edit shipment details
            </Link>
          </Button>
        </div>
      )}
      <OfferRates id={id} offers={offers} />
    </>
  )
}

const OfferRates = ({
  id,
  offers,
}: {
  id: string
  offers: Awaited<ReturnType<typeof getOfferById>>
}) => {
  if (offers.mode === 'SEA_FCL') {
    const linesFreightRates = offers.offers.line_charges
    const localsRates = offers.offers.local_charges
    return (
      <SeaFclComp
        id={id}
        locations={offers.locations}
        linesFreightRates={linesFreightRates}
        containerTypes={offers.container_types}
        containerDetails={offers.container_details}
        weightUnit={offers.weight_unit}
        service_type={offers.service_type}
        tags={offers.tags}
        offerId={offers.blok_id}
        localCharges={localsRates}
      />
    )
  } else if (offers.mode === 'WAR') {
    const { package_type, carrier } = offers
    return (
      <WarehouseComp
        id={id}
        mode="WAR"
        locations={offers.locations}
        containerType={package_type}
        containerLabel={package_type}
        service_type={offers.service_type}
        tags={offers.tags}
        offerId={offers.blok_id}
        offers={offers.offers}
        carrier={carrier}
        totalCost={offers.total_cost}
      />
    )
  }
  if (offers.mode === 'LAND') {
    const { package_type, carrier } = offers
    return (
      <LandComp
        id={id}
        mode="LAND"
        locations={offers.locations}
        containerType={package_type}
        containerLabel={package_type}
        service_type={offers.service_type}
        tags={offers.tags}
        offerId={offers.blok_id}
        offers={offers.offers}
        carrier={carrier}
        totalCost={offers.total_cost}
      />
    )
  } else if (offers.mode === 'AIR') {
    const { package_type, carrier, estimated_days } = offers
    return (
      <AirComp
        id={id}
        mode="AIR"
        locations={offers.locations}
        containerType={package_type}
        containerLabel={package_type}
        service_type={offers.service_type}
        tags={offers.tags}
        offerId={offers.blok_id}
        offers={offers.offers}
        carrier={carrier}
        estimatedDays={estimated_days}
        totalCost={offers.total_cost}
      />
    )
  } else if (offers.mode === 'SEA_LCL') {
    const { package_type, carrier } = offers
    return (
      <SeaLclComp
        id={id}
        mode="SEA_LCL"
        locations={offers.locations}
        containerType={package_type}
        containerLabel={package_type}
        service_type={offers.service_type}
        tags={offers.tags}
        offerId={offers.blok_id}
        offers={offers.offers}
        carrier={carrier}
        totalCost={offers.total_cost}
      />
    )
  } else if (offers.mode === 'SEA_DG') {
    return (
      <SeaDGComp
        id={id}
        locations={offers.locations}
        linesFreightRates={offers.offers.line_charges}
        containerTypes={offers.container_types}
        containerDetails={offers.container_details}
        weightUnit={offers.weight_unit}
        service_type={offers.service_type}
        tags={offers.tags}
        offerId={offers.blok_id}
        localCharges={offers.offers.local_charges}
      />
    )
  } else if (offers.mode === 'SEA_RF') {
    return (
      <SeaRFComp
        id={id}
        locations={offers.locations}
        linesFreightRates={offers.offers.line_charges}
        containerTypes={offers.container_types}
        containerDetails={offers.container_details}
        weightUnit={offers.weight_unit}
        service_type={offers.service_type}
        tags={offers.tags}
        offerId={offers.blok_id}
        localCharges={offers.offers.local_charges}
      />
    )
  } else if (offers.mode === 'SEA_IG') {
    return (
      <SeaIgComp
        id={id}
        locations={offers.locations}
        linesFreightRates={offers.offers.line_charges}
        containerTypes={offers.container_types}
        containerDetails={offers.container_details}
        weightUnit={offers.weight_unit}
        service_type={offers.service_type}
        tags={offers.tags}
        offerId={offers.blok_id}
        localCharges={offers.offers.local_charges}
      />
    )
  } else if (offers.mode === 'SEA_OOG') {
    return (
      <SeaOogComp
        id={id}
        locations={offers.locations}
        linesFreightRates={offers.offers.line_charges}
        containerTypes={offers.container_types}
        containerDetails={offers.container_details}
        weightUnit={offers.weight_unit}
        service_type={offers.service_type}
        tags={offers.tags}
        offerId={offers.blok_id}
        localCharges={offers.offers.local_charges}
      />
    )
  } else {
    return null
  }
}
