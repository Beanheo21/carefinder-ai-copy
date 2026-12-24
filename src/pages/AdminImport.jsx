import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import {
  Upload, Loader2, CheckCircle, AlertCircle,
  FileSpreadsheet, Database, ArrowRight, ShieldOff
} from 'lucide-react';
import MobileHeader from '@/components/MobileHeader';

export default function AdminImport() {
  const navigate = useNavigate();
  const { user, isLoadingAuth } = useAuth();
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [extracting, setExtracting] = useState(false);
  const [importing, setImporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === 'text/csv') {
      setFile(selectedFile);
      setError(null);
      setResults(null);
    } else {
      setError('Please select a valid CSV file');
      setFile(null);
    }
  };

  const handleImport = async () => {
    if (!file) {
      setError('Please select a file first');
      return;
    }

    try {
      setError(null);
      setProgress(10);

      // Step 1: Upload file
      setUploading(true);
      const uploadResult = await base44.integrations.Core.UploadFile({ file });
      const fileUrl = uploadResult.file_url;
      setProgress(30);
      setUploading(false);

      // Step 2: Extract data from CSV — schema matches base44/entities/Hospital.jsonc
      setExtracting(true);
      const schema = {
        type: "array",
        items: {
          type: "object",
          properties: {
            "Facility Name": { type: "string" },
            "Address": { type: "string" },
            "City": { type: "string" },
            "State": { type: "string" },
            "ZIP Code": { type: "string" },
            "County": { type: "string" },
            "Telephone Number": { type: "string" },
            "Hospital Type": { type: "string" },
            "Ownership": { type: "string" },
            "Emergency Services": { type: "string" },
            "Latitude": { type: "string" },
            "Longitude": { type: "string" },
            "Hours": { type: "string" },
            "Verified": { type: "string" },
            "Accepts Walk-ins": { type: "string" },
            "Low Cost": { type: "string" },
          }
        }
      };

      const extractResult = await base44.integrations.Core.ExtractDataFromUploadedFile({
        file_url: fileUrl,
        json_schema: schema
      });

      if (extractResult.status === 'error') {
        throw new Error(extractResult.details || 'Failed to extract data');
      }

      const extractedData = extractResult.output || [];
      setProgress(60);
      setExtracting(false);

      // Step 3: Transform to match the Hospital entity schema and bulk insert.
      // latitude/longitude are required by the schema, so rows missing valid
      // coordinates are skipped rather than silently failing the whole import.
      const parseBool = (v) => ['yes', 'true', 'y', '1'].includes(String(v ?? '').toLowerCase());

      const validRows = [];
      let skippedNoCoords = 0;
      let skippedNoName = 0;

      extractedData.forEach(row => {
        const facility_name = row['Facility Name']?.trim();
        const latitude = parseFloat(row['Latitude']);
        const longitude = parseFloat(row['Longitude']);

        if (!facility_name) {
          skippedNoName++;
          return;
        }
        if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
          skippedNoCoords++;
          return;
        }

        validRows.push({
          facility_name,
          address: row['Address'] || '',
          city: row['City'] || '',
          state: row['State'] || '',
          zip_code: row['ZIP Code'] || '',
          county: row['County'] || '',
          phone: row['Telephone Number'] || '',
          hospital_type: row['Hospital Type'] || '',
          ownership: row['Ownership'] || '',
          emergency_services: /^y/i.test(row['Emergency Services'] || '') ? 'Yes' : 'No',
          latitude,
          longitude,
          hours: row['Hours'] || '',
          verified: parseBool(row['Verified']),
          accepts_walkins: parseBool(row['Accepts Walk-ins']),
          low_cost: parseBool(row['Low Cost']),
        });
      });

      setImporting(true);

      let importedCount = 0;
      if (validRows.length > 0) {
        const importResponse = await base44.functions.invoke('importHospitals', { hospitals: validRows });
        importedCount = importResponse.data?.imported ?? validRows.length;
      }

      setProgress(100);
      setImporting(false);
      setResults({
        total: extractedData.length,
        imported: importedCount,
        skipped: extractedData.length - importedCount,
        skippedNoCoords,
        skippedNoName,
      });

    } catch (err) {
      setError(err.message || 'Import failed');
      setUploading(false);
      setExtracting(false);
      setImporting(false);
    }
  };

  // Gate this page behind admin role — importHospitals already rejects
  // non-admins server-side, but there's no reason to expose the UI/flow
  // to everyone since guests can reach any route (requiresAuth: false).
  if (isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (user?.role !== 'admin') {
    return (
      <>
        <MobileHeader title="Import Hospital Data" />
        <div className="min-h-screen bg-background flex items-center justify-center px-6">
          <div className="text-center max-w-sm">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-2xl mb-6">
              <ShieldOff className="w-8 h-8 text-red-600 dark:text-red-400" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">Admins Only</h1>
            <p className="text-muted-foreground mb-6">
              This tool imports data directly into the hospital directory and is restricted to administrators.
            </p>
            <Button onClick={() => navigate('/Hospitals')}>Back to Hospitals</Button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <MobileHeader title="Import Hospital Data" />
      <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-6">
            <Database className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-4">Import Hospital Data</h1>
          <p className="text-xl text-muted-foreground">
            Upload your CSV file to import hospital records
          </p>
        </div>

        {/* Upload Section */}
        {!results && (
          <div className="bg-white rounded-2xl border border-border p-8 mb-8">
            <div className="flex items-center gap-4 mb-6">
              <FileSpreadsheet className="w-6 h-6 text-muted-foreground/60" />
              <h2 className="text-xl font-semibold text-foreground">Select CSV File</h2>
            </div>

            <div className="mb-6">
              <Input
                type="file"
                accept=".csv"
                onChange={handleFileChange}
                aria-label="Select a CSV file to import"
                className="cursor-pointer"
              />
              {file && (
                <p className="text-sm text-green-600 mt-2 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  {file.name} selected
                </p>
              )}
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-red-800">{error}</p>
              </div>
            )}

            <Button
              onClick={handleImport}
              disabled={!file || uploading || extracting || importing}
              aria-label="Start importing hospital data from selected CSV"
              aria-busy={uploading || extracting || importing}
              className="w-full h-14 text-lg bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 border-0 gap-2"
            >
              {uploading || extracting || importing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  {uploading && 'Uploading...'}
                  {extracting && 'Extracting Data...'}
                  {importing && 'Importing to Database...'}
                </>
              ) : (
                <>
                  <Upload className="w-5 h-5" />
                  Import Hospital Data
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </Button>

            {(uploading || extracting || importing) && (
              <div className="mt-6">
                <Progress value={progress} className="h-2" />
                <p className="text-sm text-muted-foreground text-center mt-2">{progress}% complete</p>
              </div>
            )}
          </div>
        )}

        {/* Results Section */}
        {results && (
          <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl border border-green-200 p-8 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-4">Import Complete</h2>

            <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto mb-4">
              <div className="bg-white rounded-xl p-4">
                <div className="text-3xl font-bold text-primary">{results.total}</div>
                <div className="text-sm text-muted-foreground">Total Records</div>
              </div>
              <div className="bg-white rounded-xl p-4">
                <div className="text-3xl font-bold text-green-600">{results.imported}</div>
                <div className="text-sm text-muted-foreground">Imported</div>
              </div>
              <div className="bg-white rounded-xl p-4">
                <div className="text-3xl font-bold text-muted-foreground/60">{results.skipped}</div>
                <div className="text-sm text-muted-foreground">Skipped</div>
              </div>
            </div>

            {(results.skippedNoCoords > 0 || results.skippedNoName > 0) && (
              <p className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 mb-6 text-left max-w-lg mx-auto">
                {results.skippedNoCoords > 0 && <>{results.skippedNoCoords} row(s) skipped — missing valid Latitude/Longitude. </>}
                {results.skippedNoName > 0 && <>{results.skippedNoName} row(s) skipped — missing Facility Name.</>}
              </p>
            )}

            <Button
              onClick={() => {
                setFile(null);
                setResults(null);
                setProgress(0);
              }}
              variant="outline"
              aria-label="Import another CSV file"
              className="mr-3 min-h-[44px]"
            >
              Import Another File
            </Button>
            <Button
              onClick={() => navigate('/Hospitals')}
              aria-label="Go to the Hospitals list"
              className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 border-0 min-h-[44px]"
            >
              View Hospitals
            </Button>
          </div>
        )}

        {/* Instructions */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
          <h3 className="font-semibold text-amber-900 mb-3">CSV Format Requirements:</h3>
          <ul className="space-y-2 text-sm text-amber-800">
            <li>• Required columns: <strong>Facility Name</strong>, <strong>Latitude</strong>, <strong>Longitude</strong></li>
            <li>• Recommended: <strong>Address</strong>, <strong>City</strong>, <strong>State</strong>, <strong>ZIP Code</strong>, <strong>Telephone Number</strong>, <strong>Hospital Type</strong>, <strong>Emergency Services</strong></li>
            <li>• Optional: <strong>Hours</strong>, <strong>Verified</strong>, <strong>Accepts Walk-ins</strong>, <strong>Low Cost</strong> (Yes/No)</li>
            <li>• Rows missing a valid Latitude/Longitude are skipped — they're required to place facilities on the map</li>
          </ul>
        </div>
      </div>
      </div>
    </>
  );
}
