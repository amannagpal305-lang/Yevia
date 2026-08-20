import { InformationReport } from '@/lib/models';

const INITIAL_REPORTS: InformationReport[] = [
  {
    id: 'REP-101',
    itemId: 'item-plumb-02',
    itemName: 'Complete Bathroom Fittings & Tap Installation',
    providerId: 'p-quickfix',
    issueType: 'INCORRECT_PRICE',
    description: 'Visiting charge was listed as ₹699, verified with provider that it includes first 60 mins labor.',
    submittedBy: 'kavita.s@example.com',
    timestamp: '2 days ago',
    status: 'VERIFIED_CORRECTED',
  },
];

export class ReportService {
  private static STORAGE_KEY = 'yevia_information_reports';

  static getReports(): InformationReport[] {
    if (typeof window === 'undefined') return INITIAL_REPORTS;
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return INITIAL_REPORTS;
  }

  static submitReport(
    itemId: string,
    itemName: string,
    providerId: string,
    issueType: InformationReport['issueType'],
    description: string,
    submittedBy?: string
  ): InformationReport {
    const newReport: InformationReport = {
      id: `REP-${Math.floor(100 + Math.random() * 900)}`,
      itemId,
      itemName,
      providerId,
      issueType,
      description,
      submittedBy: submittedBy || 'Anonymous Customer',
      timestamp: 'Just now',
      status: 'PENDING_REVIEW',
    };

    const existing = this.getReports();
    const updated = [newReport, ...existing];
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {}

    return newReport;
  }
}
