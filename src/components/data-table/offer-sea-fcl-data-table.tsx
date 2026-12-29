'use client'
import { inFormater, usFormater } from '@/lib/utils'
import { ColumnDef } from '@tanstack/react-table'
import { DataTable } from './data-table'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useMemo, useState } from 'react'

type DataType = {
  label: string
  d2: number
  d4: number
  d5: number
  total: number
}
// Mobile Card Component for individual rows
const MobileDataCard = ({
  item,
  index,
  currency,
  containerLabels,
}: {
  item: DataType
  index: number
  currency: 'INR' | 'USD'
  containerLabels: {
    d2?: string | null
    d4?: string | null
    d5?: string | null
  }
}) => {
  const curencyFormater = currency === 'INR' ? inFormater : usFormater
  const cells = [
    containerLabels?.d2 ? { label: containerLabels.d2, value: item.d2 } : null,
    containerLabels?.d4 ? { label: containerLabels.d4, value: item.d4 } : null,
    containerLabels?.d5 ? { label: containerLabels.d5, value: item.d5 } : null,
    { label: 'Total', value: item.total },
  ].filter((cell): cell is { label: string; value: number } => cell !== null)
  return (
    <Card className="mb-3">
      <CardHeader>
        <CardTitle className="text-lg">
          {index + 1}. {item.label}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        <div className="grid grid-cols-2 gap-3 text-sm">
          {cells.map((cell) => (
            <div key={cell.label} className="text-center">
              <div className="mb-1 text-sm text-gray-500">{cell.label}</div>
              <div className="font-medium">
                {curencyFormater.format(cell.value)}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
export const OfferSeaFclDataTable = ({
  data,
  containerLabels,
  grandTotal,
  currency = 'INR',
  independentFooter = true,
}: {
  data: DataType[]
  grandTotal: number
  containerLabels: {
    d2?: string | null
    d4?: string | null
    d5?: string | null
  }
  currency: 'INR' | 'USD'
  independentFooter?: boolean
}) => {
  const [paginationState] = useState({
    pageIndex: 0,
    pageSize: 30,
  })

  const quoteColumn: ColumnDef<DataType>[] = useMemo(() => {
    const curencyFormater = currency === 'INR' ? inFormater : usFormater
    let columns: ColumnDef<DataType>[] = [
      {
        id: '#',
        header: '#',
        cell: ({ row }) => row.index + 1,
      },
      {
        accessorKey: 'label',
        header: 'Items & Descriptions',
      },
    ]

    if (containerLabels?.d2) {
      columns.push({
        id: 'd2',
        accessorKey: 'd2',
        header: `${containerLabels.d2}`,
        cell: ({ row }) => {
          return (
            <p className="text-left text-zinc-700">
              {curencyFormater.format(row.original.d2)}
            </p>
          )
        },
      })
    }

    if (containerLabels?.d4) {
      columns.push({
        id: 'd4',
        accessorKey: 'd4',
        header: `${containerLabels.d4}`,
        cell: ({ row }) => {
          return (
            <p className="text-left text-zinc-700">
              {curencyFormater.format(row.original.d4)}
            </p>
          )
        },
      })
    }

    if (containerLabels?.d5) {
      columns.push({
        id: 'd5',
        accessorKey: 'd5',
        header: `${containerLabels.d5}`,
        cell: ({ row }) => {
          return (
            <p className="text-left text-zinc-700">
              {curencyFormater.format(row.original.d5)}
            </p>
          )
        },
      })
    }

    columns.push({
      id: 'total',
      accessorKey: 'total',
      header: 'TOTAL',
      cell: ({ row }) => {
        return (
          <p className="text-left font-semibold text-zinc-700">
            {curencyFormater.format(row.original.total)}
          </p>
        )
      },
      footer: () => {
        return (
          <div className="mt-6 w-full pt-4">
            <div className="flex items-baseline justify-end gap-4 px-4 py-2">
              <span className="text-lg font-semibold text-gray-700">
                Grand Total
              </span>
              <span className="text-2xl font-bold tracking-tight text-green-700">
                {curencyFormater.format(grandTotal)}
              </span>
            </div>
          </div>
        )
      },
    })

    return columns
  }, [currency, containerLabels, grandTotal])
  return (
    <div className="w-full">
      {/* Mobile View - Cards */}
      <div className="block md:hidden">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Pricing Details
          </h3>
          <p className="text-sm text-gray-600">Breakdown by container type</p>
        </div>
        {data.map((item, index) => (
          <MobileDataCard
            key={index}
            item={item}
            index={index}
            currency={currency}
            containerLabels={containerLabels}
          />
        ))}
      </div>

      {/* Desktop View - Table */}
      <div className="hidden md:block">
        <DataTable
          columns={quoteColumn}
          data={data}
          paginationState={paginationState}
          independentFooter={independentFooter}
        />
      </div>
    </div>
  )
}
