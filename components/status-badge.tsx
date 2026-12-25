import { Badge } from "@/components/arc/badge/badge";
import type { Status } from "@/lib/types";

const LABELS: Record<Status, string> = { live: "Live", pending: "Being checked", rejected: "Needs changes" };

export const StatusBadge = ({ status }: { status: Status }) => <Badge size="lg">{LABELS[status]}</Badge>;
