'use client'
import { formatDate } from 'lib/utils'
import Tabs, { Tab } from 'components/ui/tabs'
import { DocumentList } from './document-list'
import type { Facility } from 'lib/types'

interface FacilityViewProps {
  facility: Facility
  onClose: () => void
}

export function FacilityView({ facility, onClose }: FacilityViewProps) {
  const tabs: Tab[] = [
    {
      label: 'Basic Info',
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Info label="City" value={facility.city} />
            <Info label="State" value={facility.state} />
            <Info label="Pincode" value={facility.pincode} />
            <div className="p-4">
              <p className="text-sm text-muted-foreground">Status</p>
              <p
                className={`text-lg font-semibold ${facility.status === 'active'
                  ? 'text-green-600'
                  : facility.status === 'inactive'
                    ? 'text-yellow-600'
                    : 'text-red-600'
                  }`}
              >
                {facility.status?.charAt(0).toUpperCase() +
                  facility.status?.slice(1)}
              </p>
            </div>
          </div>

          {facility.address && (
            <div className="p-4">
              <p className="text-sm text-muted-foreground mb-2">Address</p>
              <p>{facility.address}</p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <Info
              label="Opening Date"
              value={
                facility.openingDate
                  ? formatDate(facility.openingDate)
                  : '-'
              }
            />
            <Info
              label="Last Renovation"
              value={
                facility.lastRenovationDate
                  ? formatDate(facility.lastRenovationDate)
                  : '-'
              }
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <Info
              label="Built Up Area"
              value={`${facility.areaDetails?.builtUpArea || 0} Sq.Ft`}
            />
            <Info
              label="Carpet Area"
              value={`${facility.areaDetails?.carpetArea || 0} Sq.Ft`}
            />
            <Info
              label="Facility Type"
              value={facility.classification?.customFacilityType}
            />
          </div>
        </div>
      ),
    },
    {
      label: 'Contact',
      content: (
        <div className="space-y-4">
          <div className='flex flex-col gap-4 md:flex-row'>
            <POC title="Primary POC" poc={facility.primaryPOC} />
            <POC title="Secondary POC" poc={facility.secondaryPOC} />
          </div>

          {facility.clientAdminPOCMobileNumber && (
            <Info
              label="Client Admin POC Mobile"
              value={facility.clientAdminPOCMobileNumber}
            />
          )}

          {facility.srOwnerMobileNumber && (
            <Info
              label="SR Owner Mobile"
              value={facility.srOwnerMobileNumber}
            />
          )}
        </div>
      ),
    },
    {
      label: 'Location',
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Info label="Latitude" value={facility.location?.latitude} />
            <Info label="Longitude" value={facility.location?.longitude} />
          </div>

          {facility.location?.latitude &&
            facility.location?.longitude && (
              <iframe
                width="100%"
                height="300"
                className="rounded"
                src={`https://maps.google.com/maps?q=${facility.location.latitude},${facility.location.longitude}&z=15&output=embed`}
              />
            )}
        </div>
      ),
    },
    {
      label: 'Documents',
      content: <DocumentList facilityId={facility.id} />,
    },
  ]

  return (
    <div className="space-y-6 h-[70vh] overflow-y-auto scrollbar-hide">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold">{facility.name}</h2>
          <p className="text-muted-foreground">Code: {facility.code}</p>
        </div>
      </div>

      <Tabs tabs={tabs} />
    </div>
  )
}


function Info({ label, value }: { label: string; value?: any }) {
  return (
    <div className="p-4">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="text-lg font-semibold">{value || '-'}</p>
    </div>
  )
}

function POC({ title, poc }: { title: string; poc?: any }) {
  if (!poc?.name && !poc?.email) return null

  return (
    <div className="p-4 bg-muted/30">
      <h3 className="font-semibold mb-2">{title}</h3>
      <div className="space-y-1 text-sm">
        {poc.name && <p>Name: {poc.name}</p>}
        {poc.mobileNumber && <p>Mobile: {poc.mobileNumber}</p>}
        {poc.email && <p>Email: {poc.email}</p>}
      </div>
    </div>
  )
}
