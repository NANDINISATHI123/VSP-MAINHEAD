"use client"

import * as React from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import type { User } from "@/lib/types"

export function UsersDataTable({ data }: { data: User[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Phone Number</TableHead>
          <TableHead className="hidden md:table-cell">
            User ID
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((user) => (
          <TableRow key={user.id}>
            <TableCell>
              <div className="font-medium">{user.name}</div>
            </TableCell>
            <TableCell>
              {user.phone}
            </TableCell>
            <TableCell className="hidden md:table-cell">
              {user.id}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
