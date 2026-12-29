import React, { useContext, useEffect, useMemo } from 'react'
import { FormMetaProvider } from '@/provider'
import { CheckBoxWrapper } from '../_components/form-wrapper/check-box-wrapper'
import { FilteredCombobox } from '../_components/filtered-combobox'
import { Prediction } from '@/types/google'
import { useFormContext, useWatch } from 'react-hook-form'
import { AllDataCombobox } from '../_components/all-data-combobox'
import { AirPortsType } from '@/models/air-ports'
import { CountryCombobox } from '../_components/form-wrapper/country-combobox'
import { AIR_ORIGIN_COUNTRIES_OPTIONS } from '@/constants/air-form'
export const OriginAirForm = () => {
  const {
    setValue,
    control,
    resetField,
    formState: { errors },
  } = useFormContext()
  const watchOriCountry = useWatch({ control, name: 'ori_country' }) as string
  const watchPlaceId = useWatch({
    control,
    name: 'pickup_location.place_id',
  }) as string
  const watchPick = useWatch({ control, name: 'pickup_check' }) as boolean

  const { isPrefilling } = useContext(FormMetaProvider)

  useEffect(() => {
    // Edit shipment: keep the saved details on first load
    if (isPrefilling?.current) return
    // null, not undefined: undefined would bring back the saved location
    setValue('pickup_location', null)
    resetField('ori_airport')
  }, [watchPick, watchOriCountry, resetField, setValue, isPrefilling])

  const resetString = useMemo(() => {
    return `${watchOriCountry}-${watchPlaceId}-${watchPick}`
  }, [watchOriCountry, watchPlaceId, watchPick])
  const airportApi = watchPick
    ? `/api/autos/air-ports?country=${watchOriCountry}&place_id=${watchPlaceId}`
    : `/api/autos/air-ports/all?country=${watchOriCountry}`

  return (
    <>
      <CheckBoxWrapper
        label="Do you want pick up trucking service?"
        field="pickup_check"
      />
      <div className="mt-5 flex flex-col items-center gap-2 md:flex-row">
        <CountryCombobox
          field="ori_country"
          label="Country"
          countries={AIR_ORIGIN_COUNTRIES_OPTIONS}
          divClass={`w-full ${watchPick && 'md:w-1/4'} `}
          labelClass="required"
          showError={false}
        />

        {watchPick && (
          <FilteredCombobox<Prediction>
            label="Pickup Location"
            placeHolder="Enter pincode or address"
            fieldName="pickup_location"
            getOptionLabel={(option) => option.description}
            fetchUrl={`/api/autos/google?country=${watchOriCountry}`}
            showError={false}
            valueSetterCallback={(location) => {
              setValue('pickup_location', {
                description: location.description,
                place_id: location.place_id,
              })
            }}
          />
        )}
      </div>
      {errors.ori_country && (
        <span className="text-sm text-red-500">
          {errors.ori_country.message as string}
        </span>
      )}
      {errors.pickup_location && (
        <span className="text-sm text-red-500">
          {errors.pickup_location.message as string}
        </span>
      )}
      <AllDataCombobox<AirPortsType>
        key={resetString}
        resetString={resetString}
        label="Airport"
        placeHolder="Enter airport name or code"
        fieldName="ori_airport"
        fetchUrl={airportApi}
        getOptionLabel={(option) => `${option.port_name}-(${option.port_code})`}
        valueSetterCallback={(port) => {
          const { port_name, port_code, location, port_type } = port
          setValue('ori_airport', {
            port_name: port_name,
            port_code,
            type: port_type,
            lat: location?.coordinates[1],
            lng: location?.coordinates[0],
          })
        }}
      />
    </>
  )
}
