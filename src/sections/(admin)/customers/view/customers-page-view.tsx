"use client";
import { DataState } from "@/components/common/data-state";
import { MainContainer } from "@/components/common/page-layout";
import { TableHeader } from "@/components/table";
import { ColumnDef } from "@/components/table/table-header";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { useGetAllCustomer } from "@/hooks/queries/use-customer";
import { formatDateTime } from "@/utils/format-data";
import { Plus } from "lucide-react";
import React from "react";

const columns: ColumnDef[] = [
  {
    key: "name",
    title: "Name",
  },
  { key: "phone", title: "Phone Number" },
  { key: "points_balance", title: "Point Balance" },
  { key: "created_at", title: "Created At" },
];

export default function CustomersPageView() {
  const { data: customers, isLoading, isError } = useGetAllCustomer();
  return (
    <MainContainer title={"Customers"}>
      <div className="flex justify-between items-end">
        <p className="text-sm">Total: {customers?.data.length}</p>
        <Button>
          <Plus size={16} /> Create Customer
        </Button>
      </div>

      <DataState
        isLoading={isLoading}
        isError={isError}
        isEmpty={customers?.data.length == 0}
      />
      <Table isError={isError} isLoading={isLoading}>
        <TableHeader columns={columns} />
        <TableBody>
          {customers?.data.map((customer) => (
            <TableRow key={customer.id}>
              <TableCell>{customer.name}</TableCell>
              <TableCell>{customer.phone}</TableCell>
              <TableCell>{customer.points_balance}</TableCell>
              <TableCell>
                {formatDateTime(customer.created_at, { withTime: true })}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </MainContainer>
  );
}
