import {
  CheckCircle2,
  Circle,
  Clock,
  PlayCircle,
  AlertCircle,
  AlertTriangle,
  Info,
  Minus,
} from "lucide-react";

export const categories = [
  {
    value: "bug",
    label: "Bug",
  },
  {
    value: "feature",
    label: "Feature",
  },
  {
    value: "documentation",
    label: "Docs",
  },
  {
    value: "improvement",
    label: "Improvement",
  },
  {
    value: "refactor",
    label: "Refactor",
  },
];

export const statuses = [
  {
    value: "pending",
    label: "Pending",
    icon: Clock,
  },
  {
    value: "todo",
    label: "Todo",
    icon: Circle,
  },
  {
    value: "in progress",
    label: "In Progress",
    icon: PlayCircle,
  },
  {
    value: "completed",
    label: "Completed",
    icon: CheckCircle2,
  },
];

export const priorities = [
  {
    label: "Minor",
    value: "minor",
    icon: Minus,
  },
  {
    label: "Normal",
    value: "normal",
    icon: Info,
  },
  {
    label: "Important",
    value: "important",
    icon: AlertTriangle,
  },
  {
    label: "Critical",
    value: "critical",
    icon: AlertCircle,
  },
];
