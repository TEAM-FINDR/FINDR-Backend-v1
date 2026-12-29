export interface OpportunitySummary {
  id: string;
  title: string;
  organization: { id: string; name: string };
  category: string;
  region: string | null;
  format: string | null;
  deadlineAt: Date | null;
}
