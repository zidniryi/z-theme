import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@zidniryi/ztheme";

export interface PropRow {
  prop: string;
  type: string;
  default?: string;
  description?: string;
}

export function PropsTable({ rows }: { rows: PropRow[] }) {
  return (
    <div className="my-4 overflow-hidden rounded-xl border border-border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Prop</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Default</TableHead>
            <TableHead>Description</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.prop}>
              <TableCell className="font-mono text-xs font-medium text-primary">{row.prop}</TableCell>
              <TableCell className="font-mono text-xs text-muted-foreground">{row.type}</TableCell>
              <TableCell className="font-mono text-xs text-muted-foreground">{row.default ?? "—"}</TableCell>
              <TableCell className="text-sm text-muted-foreground">{row.description}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
