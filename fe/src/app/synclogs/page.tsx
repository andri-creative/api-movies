"use client";

import { useEffect, useState } from "react";
import { BaseLayout } from "@/components/layouts/base-layout";
import { dashboardService, type SyncLog } from "@/service/dashboard";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RefreshCcw, CheckCircle2, History } from "lucide-react";

export default function SyncLogs() {
  const [logs, setLogs] = useState<SyncLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        setLoading(true);
        const data = await dashboardService.getSyncLogs();
        setLogs(data);
      } catch (error) {
        console.error("Failed to fetch sync logs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchLogs();
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  return (
    <BaseLayout
      title="Sync Logs"
      description="Track all movie database synchronization activities."
    >
      <div className="flex-1 space-y-6 px-6 pt-0">
        <div className="@container/main space-y-6">
          <Card className="border-none shadow-none bg-transparent">
            <CardHeader className="px-0">
              <div className="flex items-center gap-2">
                <History className="w-5 h-5 text-primary" />
                <CardTitle>Synchronization History</CardTitle>
              </div>
              <CardDescription>
                A record of all data imports from external sources.
              </CardDescription>
            </CardHeader>
            <CardContent className="px-0">
              {loading ? (
                <div className="flex flex-col items-center justify-center p-12 space-y-4">
                  <RefreshCcw className="w-8 h-8 animate-spin text-muted-foreground" />
                  <p className="text-muted-foreground">Fetching sync logs...</p>
                </div>
              ) : (
                <div className="rounded-xl border bg-card">
                  <Table>
                    <TableHeader>
                      <TableRow className="hover:bg-transparent">
                        <TableHead className="w-[100px]">ID</TableHead>
                        <TableHead>Source</TableHead>
                        <TableHead>Total Fetched</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Timestamp</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {logs.length > 0 ? (
                        logs.map((log) => (
                          <TableRow key={log.id}>
                            <TableCell className="font-mono text-xs text-muted-foreground">
                              #{log.id}
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline" className="capitalize">
                                {log.source}
                              </Badge>
                            </TableCell>
                            <TableCell className="font-medium">
                              {log.totalFetched.toLocaleString()} Movies
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-1.5 text-green-600">
                                <CheckCircle2 className="w-4 h-4" />
                                <span className="text-sm font-medium">
                                  Success
                                </span>
                              </div>
                            </TableCell>
                            <TableCell className="text-right text-muted-foreground text-sm">
                              {formatDate(log.lastSyncAt)}
                            </TableCell>
                          </TableRow>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={5} className="h-24 text-center">
                            No sync logs found.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </BaseLayout>
  );
}
