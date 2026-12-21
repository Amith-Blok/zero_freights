'use client'
import { useFormContext } from 'react-hook-form'
import { useContext, useEffect } from 'react'
import { FormMetaProvider } from '@/provider'
import { LAND_MODES } from '@/constants'
import { SelectWrapper } from '../_components/form-wrapper/select-wrapper'
import { LoadAirportForm } from './load-mode-land-form'
import { LoadDomesticForm } from './load-mode-land-form'
import { LoadSeaportForm } from './load-mode-land-form'
export const LoadLandForm = () => {
  const { watch, setValue, getValues } = useFormContext()
  const watchMode = watch('modes')
  const { isPrefilling } = useContext(FormMetaProvider)
  useEffect(() => {
    // Edit shipment: keep the saved details on first load
    if (isPrefilling?.current) return
    // A port can't be used as a street address (or the reverse), so clear it.
    // null, not undefined: undefined would bring back the saved location
    if (getValues('pickup_location')) setValue('pickup_location', null)
    if (watchMode == 'DOMESTIC_TRUCKING') {
      const defaultDomesticLandLoad = [
        {
          domestic_wid: undefined,
          domestic_hgt: undefined,
          domestic_lgt: undefined,
          domestic_volume_unit: 'CM',
          domestic_quantity: undefined,
          domestic_weight: undefined,
          domestic_weight_unit: 'KG',
        },
      ]
      setValue('domestic_load', defaultDomesticLandLoad)
    }
    if (watchMode == 'AIRPORT_TRUCKING') {
      const defaultAirportTruckingLandLoad = [
        {
          airport_wid: undefined,
          airport_hgt: undefined,
          airport_lgt: undefined,
          airport_volume_unit: 'CM',
          airport_quantity: undefined,
          airport_weight: undefined,
          airport_weight_unit: 'KG',
        },
      ]
      setValue('airport_load', defaultAirportTruckingLandLoad)
    }
  }, [setValue, getValues, watchMode, isPrefilling])
  return (
    <>
      <SelectWrapper
        label="Modes of Transporation"
        field="modes"
        data={LAND_MODES}
      />
      {watchMode === 'SEAPORT_TRUCKING' && <LoadSeaportForm />}
      {watchMode === 'DOMESTIC_TRUCKING' && <LoadDomesticForm />}
      {watchMode === 'AIRPORT_TRUCKING' && <LoadAirportForm />}
    </>
  )
}
