import { X, Phone, MapPin, CheckCircle, XCircle, Star } from 'lucide-react';
import { useWaitTimeReports } from '@/hooks/useWaitTimeReports';

function WaitCell({ hospitalId }) {
  const { averageWait } = useWaitTimeReports(hospitalId);
  return averageWait != null ? <span>~{averageWait} min</span> : <span className="text-muted-foreground">No reports</span>;
}

function BoolCell({ value }) {
  return value
    ? <CheckCircle className="w-4 h-4 text-green-600 mx-auto" />
    : <XCircle className="w-4 h-4 text-muted-foreground/40 mx-auto" />;
}

const ROWS = [
  { label: 'Type', render: (h) => h.hospital_type || '—' },
  { label: 'Emergency Room', render: (h) => <BoolCell value={h.emergency_services === 'Yes'} /> },
  { label: 'Rating', render: (h) => h.overall_rating && h.overall_rating !== 'Not Available'
    ? <span className="flex items-center justify-center gap-1"><Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />{h.overall_rating}</span>
    : <span className="text-muted-foreground">—</span> },
  { label: 'Distance', render: (h) => h.distance != null ? `${h.distance.toFixed(1)} mi` : '—' },
  { label: 'Live Wait Time', render: (h) => <WaitCell hospitalId={h.id} /> },
  { label: 'Verified', render: (h) => <BoolCell value={!!h.verified} /> },
  { label: 'Walk-ins Welcome', render: (h) => <BoolCell value={!!h.accepts_walkins} /> },
  { label: 'Low Cost Options', render: (h) => <BoolCell value={!!h.low_cost} /> },
  { label: 'Insurances', render: (h) => h.insurances_accepted?.length ? h.insurances_accepted.slice(0, 3).join(', ') : '—' },
  { label: 'Specialties', render: (h) => h.specialties_offered?.length ? h.specialties_offered.slice(0, 3).join(', ') : '—' },
];

export default function HospitalCompareModal({ hospitals, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-card rounded-t-3xl sm:rounded-3xl w-full sm:max-w-4xl max-h-[92vh] overflow-y-auto p-5 sm:p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-foreground">Compare Facilities</h2>
          <button onClick={onClose} aria-label="Close comparison" className="p-2 -m-2 text-muted-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse min-w-[560px]">
            <thead>
              <tr>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase p-2 w-32"> </th>
                {hospitals.map(h => (
                  <th key={h.id} className="p-2 text-left align-top">
                    <p className="font-semibold text-foreground leading-snug">{h.facility_name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{h.address}</p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map(row => (
                <tr key={row.label} className="border-t border-border">
                  <td className="p-2 text-xs font-semibold text-muted-foreground uppercase">{row.label}</td>
                  {hospitals.map(h => (
                    <td key={h.id} className="p-2 text-center text-foreground">{row.render(h)}</td>
                  ))}
                </tr>
              ))}
              <tr className="border-t border-border">
                <td className="p-2"> </td>
                {hospitals.map(h => (
                  <td key={h.id} className="p-2">
                    <div className="flex flex-col gap-2">
                      {h.phone && (
                        <a href={`tel:${h.phone}`} className="flex items-center justify-center gap-1.5 text-xs font-medium border border-border rounded-lg py-2 hover:bg-accent transition-colors">
                          <Phone className="w-3.5 h-3.5" /> Call
                        </a>
                      )}
                      <a
                        href={`https://maps.google.com/?q=${encodeURIComponent(h.address || h.facility_name)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 text-xs font-medium bg-primary text-primary-foreground rounded-lg py-2 hover:bg-primary/90 transition-colors"
                      >
                        <MapPin className="w-3.5 h-3.5" /> Directions
                      </a>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
