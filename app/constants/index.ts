export const PRIORITY_VALUES_ARRAY = [
  {
    label: "High",
    value: "high",
  },
  {
    label: "Medium",
    value: "medium",
  },
  {
    label: "Low",
    value: "low",
  },
];

export const TODO_STATUS_ARRAY = [
  {
    label: "All",
    value: "all",
  },
  {
    label: "Completed",
    value: "completed",
  },
  {
    label: "Pending",
    value: "pending",
  },
];

export const PRIORITY_STYLES: Record<"high" | "medium" | "low", string> = {
  high: "bg-red-200 text-red-600",
  medium: "bg-orange-200 text-orange-600",
  low: "bg-yellow-300 text-yellow-800",
};
