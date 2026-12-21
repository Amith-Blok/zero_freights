'use client'
import { useForm, FormProvider, DefaultValues } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { CargoAllForm } from '../_components/cargo-all-form'
// import { DevTool } from '@hookform/devtools';

import { useRouter } from 'next/navigation'
import { AirFormTypes } from '@/schema/air-schema'
import { AIR_DEFAULT_VALUES } from '@/constants/air-form'
import { AirFormSchema } from '@/schema/air-schema'
import { CardWrapper } from '@/components/shared/card-wrapper'
import { OriginAirForm } from './origin-air-form'
import { DestinationAirForm } from './destination-air-form'
import { LoadAirForm } from './load-air-form'
import { useTransition } from 'react'
import { useToast } from '@/hooks/use-toast'
import { FormMetaProvider } from '@/provider'
import { usePrefilling } from '@/hooks/use-prefilling'
import { DevTool } from '@hookform/devtools'
import {
  AlertDialogWrapper,
  AlertTypes,
  useAlertDialog,
} from '../_components/alert-dialog-wrapper'

// initialData: saved details from an earlier search (Edit shipment details)
export const AirForm = ({
  initialData,
}: {
  initialData?: Record<string, unknown> | null
}) => {
  const airForm = useForm<AirFormTypes>({
    resolver: zodResolver(AirFormSchema),
    defaultValues: {
      ...AIR_DEFAULT_VALUES,
      ...initialData,
    } as DefaultValues<AirFormTypes>,
  })

  const isPrefilling = usePrefilling(!!initialData)
  const [loading, startTransition] = useTransition()
  const { toast } = useToast()
  const { open, type, customConfig, showAlert, onOpenChange } = useAlertDialog()

  const onHandleSubmit = (data: AirFormTypes) => {
    // console.log({ data });
    startTransition(async () => {
      const response = await fetch(`/api/form/air`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      // Check for HTTP errors
      if (!response.ok) {
        console.log({ message: 'Failed to fetch', status: response.status })
        const errorResponse = await response.json()

        showAlert(AlertTypes.ERROR, {
          title: 'Submission Failed',
          description:
            errorResponse.error ||
            'An error occurred while processing your request. Please try again.',
          primaryAction: {
            label: 'Try Again',
            onClick: () => {},
          },
          secondaryAction: {
            label: 'Contact Support',
            onClick: () => {
              window.location.href = 'https://www.bloksupplychain.com/contact'
            },
          },
        })
        return
      }
      const result = await response.json()
      if (result.offer_id) {
        router.push(`/offer/${result.offer_id}`)
      }
      // console.log({ result });
    })
  }
  const router = useRouter()

  return (
    <FormMetaProvider.Provider value={{ loading, isPrefilling }}>
      <FormProvider {...airForm}>
        <form onSubmit={airForm.handleSubmit(onHandleSubmit)}>
          <div className="flex w-full flex-col gap-2 bg-white lg:flex-row">
            <CardWrapper
              cardTitle="Load"
              titleClass="font-medium"
              cardClass="w-full bg-white"
            >
              <LoadAirForm />
            </CardWrapper>
            <CardWrapper
              cardTitle="Origin"
              titleClass="font-medium"
              cardClass="w-full bg-white"
            >
              <OriginAirForm />
            </CardWrapper>
            <CardWrapper
              cardTitle="Destination"
              titleClass="font-medium"
              cardClass="w-full bg-white"
            >
              <DestinationAirForm />
            </CardWrapper>
            <CardWrapper
              cardTitle="Cargo"
              titleClass="font-medium"
              cardClass="w-full bg-white"
            >
              <CargoAllForm />
            </CardWrapper>
          </div>
        </form>
        <DevTool control={airForm.control} />

        {/* Alert Dialog */}
        <AlertDialogWrapper
          open={open}
          onOpenChange={onOpenChange}
          type={type}
          customConfig={customConfig}
        />
      </FormProvider>
    </FormMetaProvider.Provider>
  )
}
