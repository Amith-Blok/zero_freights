import { AirForm } from '@/components/quote-forms/air-form/air-form'
import { LandForm } from '@/components/quote-forms/land-form/land-form'
import { SeaForm } from '@/components/quote-forms/sea-form/sea-form'
import { WarehouseForm } from '@/components/quote-forms/warehouse-form/warehouse-form'
import { CardWrapper } from '@/components/shared/card-wrapper'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { getUser } from '@/lib/user'
import { BlokVerificationDialogForm } from '@/components/auth/blok-verificaiton-dailog-form'
import { EditFormData, getFormDataByOfferId } from '@/data/offer/offer'

export default async function HomePage(props: {
  // NOTE: If offerId is provided, the saved offer data will be loaded
  searchParams: Promise<{ mode: string; offerId?: string }>
}) {
  const user = await getUser()

  const searchParams = await props.searchParams
  let defaultMode = searchParams.mode ?? ''
  let offerId = searchParams.offerId ?? null

  if (!['SEA', 'LAND', 'AIR', 'WAR'].includes(defaultMode)) {
    defaultMode = 'SEA'
  }
  if (!user?.blokVerified) {
    return (
      <BlokVerificationDialogForm
        userId={user?.id || ''}
        open={true}
        redirectTo={`/get-rates?mode=${defaultMode}`}
      />
    )
  }
  // Edit shipment details: load the saved form of this offer (owner only)
  const editData =
    offerId && user?.id
      ? await getFormDataByOfferId({
          offerId: offerId,
          userId: user.id,
        })
      : null
  if (editData) defaultMode = editData.tab
  // console.log({ defaultMode })
  return (
    <div className="flex w-full items-center justify-center bg-transparent">
      <CardWrapper
        cardTitle="Instant Quote"
        cardDescription="For India to US ,Canada & Europe."
        titleClass="text-2xl"
        cardClass="my-5  md:m-5 w-full min-h-screen bg-white bg-opacity-95"
      >
        <TabComponent
          key={`${defaultMode}-${editData ? offerId : ''}`}
          defaultTab={defaultMode}
          editData={editData}
        />
      </CardWrapper>
    </div>
  )
}

const TabComponent = async (params: {
  defaultTab: string
  editData: EditFormData | null
}) => {
  // Saved details go only to the form they belong to
  const savedFor = (tab: EditFormData['tab']) =>
    params.editData?.tab === tab ? params.editData.data : null
  return (
    <Tabs defaultValue={params.defaultTab}>
      <div className="flex flex-col">
        <div className="w-full md:w-[400px]">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="SEA" className="text-xs md:text-sm">
              🌊Sea
            </TabsTrigger>
            <TabsTrigger value="AIR" className="text-xs md:text-sm">
              ✈️Air
            </TabsTrigger>
            <TabsTrigger value="LAND" className="text-xs md:text-sm">
              🚛Land
            </TabsTrigger>
            <TabsTrigger value="WAR" className="text-xs md:text-sm">
              🏭Warehouse
            </TabsTrigger>
          </TabsList>
        </div>
        <div>
          <TabsContent value="SEA">
            <SeaForm initialData={savedFor('SEA')} />
          </TabsContent>
          <TabsContent value="AIR">
            <AirForm initialData={savedFor('AIR')} />
          </TabsContent>
          <TabsContent value="LAND">
            <LandForm initialData={savedFor('LAND')} />
          </TabsContent>
          <TabsContent value="WAR">
            <WarehouseForm initialData={savedFor('WAR')} />
          </TabsContent>
        </div>
      </div>
    </Tabs>
  )
}
