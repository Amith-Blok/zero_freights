/* eslint-disable react-hooks/exhaustive-deps */
import { useFormContext, useWatch } from 'react-hook-form'
import { CheckBoxWrapper } from '../_components/form-wrapper/check-box-wrapper'
import { AllDataCombobox } from '../_components/all-data-combobox'
import { SeaPortsType } from '@/models/sea-ports'
import { FilteredCombobox } from '../_components/filtered-combobox'
import { Prediction } from '@/types/google'
import { WAREHOUSE_COUNTRIES_OPTION } from '@/constants/warehosue'
import { useContext, useEffect } from 'react'
import { FormMetaProvider } from '@/provider'
import { CountryCombobox } from '../_components/form-wrapper/country-combobox'
export const OriginWarehouseForm = () => {
  const { setValue, control } = useFormContext()
  const watchMode = useWatch({ control, name: 'modes' })
  const watchGoogleCheck = useWatch({ control, name: 'is_google_location' })
  const watchPickupLocation = useWatch({ control, name: 'pickup_location' })
  const watchCountry = useWatch({ control: control, name: 'country' })
  const airportLink = `/api/autos/air-ports/all?country=${watchCountry}`
  const seaportLink = `/api/autos/sea-ports?country=${watchCountry}`
  const googleLink = `/api/autos/google?country=${watchCountry}`
  const fetchUrl = watchMode === 'LTL_WAREHOUSE' ? airportLink : seaportLink

  const { isPrefilling } = useContext(FormMetaProvider)
  useEffect(() => {
    // Edit shipment: keep the saved details on first load
    if (isPrefilling?.current) return
    if (watchPickupLocation) {
      // null, not undefined: undefined would bring back the saved location
      setValue('pickup_location', null)
      setValue('delivery_location', null)
    }
  }, [setValue, watchMode, watchGoogleCheck])

  return (
    <>
      <CheckBoxWrapper
        label="Zipcode or city name instead of port icd rail ramp input?"
        field="is_google_location"
        labelClass="font-normal"
      />
      <div className="mt-5 flex flex-col items-center gap-2">
        <CountryCombobox
          field="country"
          label="Country"
          countries={WAREHOUSE_COUNTRIES_OPTION}
          divClass="w-full"
          labelClass="required"
        />

        {watchGoogleCheck ? (
          <FilteredCombobox<Prediction>
            label="Pickup Location"
            placeHolder="Enter pincode or address"
            fieldName="pickup_location"
            getOptionLabel={(option) => option.description}
            fetchUrl={googleLink}
            valueSetterCallback={(location) => {
              setValue('pickup_location', {
                description: location.description,
                place_id: location.place_id,
              })
            }}
          />
        ) : (
          <AllDataCombobox<SeaPortsType>
            key={`${watchMode}-${watchCountry}`}
            resetString={`${watchMode}-${watchCountry}`}
            label={
              watchMode == 'LTL_WAREHOUSE'
                ? 'Airport'
                : ' Port | ICD | Rail Ramp'
            }
            placeHolder="Enter port name or code"
            fieldName="pickup_location"
            fetchUrl={fetchUrl}
            getOptionLabel={(option) =>
              `${option.port_name}-(${option.port_code})`
            }
            valueSetterCallback={(port) => {
              const { port_name, port_code, place_id } = port
              setValue('pickup_location', {
                port_code,
                port_name,
                place_id,
              })
            }}
          />
        )}
      </div>
    </>
  )
}
