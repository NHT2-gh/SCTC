import { DataState } from "@/components/common/data-state";
import { DataStateProps } from "@/components/common/data-state/data_state";
import { TableTitle } from "@/components/table";
import { TableTitleProps } from "@/components/table/table-title";
import { cn } from "@/lib/utils";
import React, { ReactNode } from "react";

// Props for Table
interface TableProps extends Partial<TableTitleProps> {
  children: ReactNode; // Table content (thead, tbody, etc.)
  className?: string; // Optional className for styling
  isLoading?: boolean;
  isError?: boolean;
  dataLength?: number;
  colSpan?: number;
}

// Props for TableHeader
interface TableHeaderProps {
  children: ReactNode; // Header row(s)
  className?: string; // Optional className for styling
}

// Props for TableBody
interface TableBodyProps {
  children: ReactNode; // Body row(s)
  className?: string; // Optional className for styling
}

// Props for TableRow
interface TableRowProps {
  children: ReactNode; // Cells (th or td)
  className?: string; // Optional className for styling
  onClick?: () => void;
  onDoubleClick?: () => void;
}

// Props for TableCell
interface TableCellProps {
  children: ReactNode; // Cell content
  isHeader?: boolean; // If true, renders as <th>, otherwise <td>
  className?: string; // Optional className for styling
  colSpan?: number;
}

// Table Component
const Table: React.FC<TableProps & Partial<DataStateProps>> = ({
  children,
  className,
  title,
  isLoading,
  isEmpty,
  isError,
}) => {
  return (
    <div slot="table">
      {title && <TableTitle title={title} />}
      <div className={cn("max-w-full overflow-x-auto", className)}>
        {(isLoading || isError || isEmpty) && (
          <DataState
            isLoading={isLoading}
            isError={isError}
            isEmpty={isEmpty}
          />
        )}

        {!isLoading && (
          <table className={`w-full overflow-visible scrollbar-hidden`}>
            {children}
          </table>
        )}
      </div>
    </div>
  );
};

// TableHeader Component
const TableHeader: React.FC<TableHeaderProps> = ({ children, className }) => {
  return <thead className={className}>{children}</thead>;
};

// TableBody Component
const TableBody: React.FC<TableBodyProps> = ({ children, className }) => {
  return (
    <tbody
      className={cn(
        "max-h-full overflow-y-scroll scrollbar-hidden [&_tr_td]:px-2 md:[&_tr_td]:px-3 [&_tr_td_.input-container]:px-2! md:[&_tr_td_.input-container]:px-4!",
        className,
      )}
    >
      {children}
    </tbody>
  );
};

// TableRow Component
const TableRow: React.FC<TableRowProps> = ({
  children,
  className,
  onClick,
  onDoubleClick,
}) => {
  return (
    <tr
      className={cn(
        "w-full border-b border-gray-100 dark:border-white/5",
        className,
      )}
      onClick={onClick}
      onDoubleClick={onDoubleClick}
    >
      {children}
    </tr>
  );
};

// TableCell Component
const TableCell: React.FC<TableCellProps> = ({
  children,
  className,
  colSpan,
}) => {
  return (
    <td
      colSpan={colSpan}
      className={cn(
        "table-cell min-w-fit whitespace-nowrap text-xs dark:text-gray-400 text-start text-gray-800 px-3 py-2 md:px-6 md:py-3 ",
        className,
      )}
    >
      {children || "---"}
    </td>
  );
};

export { Table, TableHeader, TableBody, TableRow, TableCell };
