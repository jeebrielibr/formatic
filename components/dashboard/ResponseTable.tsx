import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { FormResponse } from "@/types";

export function ResponseTable({
  responses,
}: {
  responses: FormResponse[];
}) {
  if (responses.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 py-12 text-center text-sm text-slate-400">
        Belum ada response.
      </div>
    );
  }

  const allKeys = Array.from(
    new Set(responses.flatMap((r) => Object.keys(r.data)))
  );

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-40">Waktu</TableHead>
            {allKeys.map((key) => (
              <TableHead key={key}>{key}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {responses.map((r) => (
            <TableRow key={r.id} className="hover:bg-green-50/50">
              <TableCell className="whitespace-nowrap text-xs text-slate-400">
                {new Date(r.submitted_at).toLocaleString("id-ID", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </TableCell>
              {allKeys.map((key) => (
                <TableCell key={key} className="text-sm">
                  {r.data[key] ?? "-"}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
