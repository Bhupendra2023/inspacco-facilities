"use client"

import { formatDate } from "lib/utils"
import { Button } from "components/ui/button"
import { Eye, Edit2, Trash2 } from "lucide-react"
import type { Facility } from "lib/types"

interface FacilityTableProps {
  facilities: Facility[]
  onView: (id: string) => void
  onEdit?: (id: string) => void
  onDelete?: (id: string) => void
}

export function FacilityTable({ facilities, onView, onEdit, onDelete }: FacilityTableProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 "
      case "inactive":
        return "bg-yellow-100 text-yellow-800 "
      case "closed":
        return "bg-red-100 text-red-800"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="overflow-x-auto p-2 md:p-6 shadow-lg rounded-lg border border-border">
      <table className="w-full" role="table">
        <thead className="border-b border-border bg-foreground/5">
          <tr>
            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Code</th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Name</th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">City</th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Opening Date</th>
            <th className="px-6 py-4  text-sm text-center font-semibold text-foreground">Actions</th>
          </tr>
        </thead>
        <tbody>
          {facilities.map((facility, index) => (
            <tr
              key={facility.id}
              className={`transition-colors hover:bg-muted/20 ${index % 2 === 0 ? "bg-background" : "bg-muted/20"}`}
            >
              <td className="px-6 py-4 text-sm font-medium text-foreground">{facility.code}</td>
              <td className="px-6 py-4 text-sm text-foreground font-medium">{facility.name}</td>
              <td className="px-6 py-4 text-sm text-muted-foreground">{facility.city || "-"}</td>
              <td className="px-6 py-4">
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(facility.status)}`}
                >
                  {facility.status.charAt(0).toUpperCase() + facility.status.slice(1)}
                </span>
              </td>
              <td className="px-6 py-4 text-sm text-muted-foreground">
                {facility.openingDate ? formatDate(facility.openingDate) : "-"}
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center justify-center ">
                  <Button
                    variant="blank"
                    size="sm"
                    onClick={() => onView(facility.id)}
                    title="View facility"
                  >
                    <Eye className="h-4 w-4 " />
                    <span className="sr-only">View</span>
                  </Button>
                  {onEdit && (
                    <Button
                      variant="blank"
                      size="sm"
                      onClick={() => onEdit(facility.id)}
                      title="Edit facility"
                    >
                      <Edit2 className="h-4 w-4 text-primary" />
                      <span className="sr-only">Edit</span>
                    </Button>
                  )}
                  {onDelete && (
                    <Button
                      variant="blank"
                      size="sm"
                      onClick={() => onDelete(facility.id)}
                      title="Delete facility"
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                      <span className="sr-only">Delete</span>
                    </Button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
