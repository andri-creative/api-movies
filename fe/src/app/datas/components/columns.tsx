import type { ColumnDef } from "@tanstack/react-table";
import type { Movie } from "../data/schema";
import { Badge } from "@/components/ui/badge";
import { DataTableColumnHeader } from "./data-table-column-header";
import { DataTableRowActions } from "./data-table-row-actions";

export const getColumns = (
  onDeleteSuccess?: (id: string) => void
): ColumnDef<Movie>[] => [
  // SELECT
  {
    id: "select",
    header: ({ table }) => (
      <input
        type="checkbox"
        checked={table.getIsAllPageRowsSelected()}
        onChange={table.getToggleAllPageRowsSelectedHandler()}
      />
    ),
    cell: ({ row }) => (
      <input
        type="checkbox"
        checked={row.getIsSelected()}
        onChange={row.getToggleSelectedHandler()}
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },

  // TITLE
  {
    accessorKey: "title",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Title" />
    ),
  },

  // YEAR
  {
    accessorKey: "startYear",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Year" />
    ),
  },

  // CONTENT RATING
  {
    accessorKey: "contentRating",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Rating" />
    ),
  },

  // SCORE
  {
    accessorKey: "averageRating",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Score" />
    ),
    cell: ({ row }) => row.original.averageRating?.toFixed(1) ?? "N/A",
  },

  // GENRES
  {
    accessorKey: "genres",
    header: "Genres",
    cell: ({ row }) => (
      <div className="flex flex-wrap gap-1">
        {row.original.genres.map((g) => (
          <Badge key={g.id} variant="outline">
            {g.name}
          </Badge>
        ))}
      </div>
    ),
    enableSorting: false,
  },
  {
    id: "actions",
    cell: ({ row }) => (
      <DataTableRowActions row={row} onDeleteSuccess={onDeleteSuccess} />
    ),
  },
];
