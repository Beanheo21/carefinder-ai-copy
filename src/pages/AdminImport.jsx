import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { 
  Upload, Loader2, CheckCircle, AlertCircle, 
  FileSpreadsheet, Database, ArrowRight 
} from 'lucide-react';
import MobileHeader from '@/components/MobileHeader';

export default function AdminImport() {
  const navigate = useNavigate();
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

      // Step 2: Extract data from CSV
      setExtracting(true);
      const schema = {
        type: "array",
        items: {
          type: "object",
          properties: {
            "Facility Name": { type: "string" },
            "Address": { type: "string" },
            "City/Town": { type: "string" },
            "State": { type: "string" },
            "ZIP Code": { type: "string" },
            "Telephone Number": { type: "string" },
            "Hospital Type": { type: "string" },
            "Emergency Services": { type: "string" },
            "Hospital overall rating": { type: "string" }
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

      const extractedData = extractResult.output;
      setProgress(60);
      setExtracting(false);

      // Step 3: Transform and bulk insert
      setImporting(true);
      const hospitals = extractedData.map(row => {
        // Map Hospital Type to our enum
        let type = 'hospital';
        const hospitalType = row['Hospital Type']?.toLowerCase() || '';
        if (hospitalType.includes('critical access')) type = 'clinic';
        else if (hospitalType.includes('psychiatric')) type = 'mental_health';
        else if (hospitalType.includes('childrens')) type = 'clinic';

        // Parse Emergency Services
        const hasER = row['Emergency Services']?.toLowerCase() === 'yes';

        // Combine address
        const fullAddress = [
          row['Address'],
          row['City/Town'],
          row['State'],
          row['ZIP Code']
        ].filter(Boolean).join(', ');

        return {
          name: row['Facility Name'],
          type,
          address: fullAddress,
          phone: row['Telephone Number'] || '',
          has_er: hasER,
          verified: true,
          notes: `Type: ${row['Hospital Type'] || 'N/A'}`
        };
      }).filter(h => h.name && h.address); // Only include valid records

      // Bulk create via admin-gated backend function
      const importResponse = await base44.functions.invoke('importHospitals', { hospitals });
      const importedCount = importResponse.data?.imported ?? hospitals.length;
      
      setProgress(100);
      setImporting(false);
      setResults({
        total: extractedData.length,
        imported: importedCount,
        skipped: extractedData.length - importedCount
      });

    } catch (err) {
      setError(err.message || 'Import failed');
      setUploading(false);
      setExtracting(false);
      setImporting(false);
    }
  };

  return (
    <>
      <MobileHeader title="Import Hospital Data" />
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-2xl mb-6">
            <Database className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Import Hospital Data</h1>
          <p className="text-xl text-gray-600">
            Upload your CSV file to import hospital records
          </p>
        </div>

        {/* Upload Section */}
        {!results && (
          <div className="bg-white rounded-2xl border border-gray-100 p-8 mb-8">
            <div className="flex items-center gap-4 mb-6">
              <FileSpreadsheet className="w-6 h-6 text-gray-400" />
              <h2 className="text-xl font-semibold text-gray-900">Select CSV File</h2>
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
              className="w-full h-14 text-lg bg-blue-600 hover:bg-blue-700 gap-2"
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
                <p className="text-sm text-gray-600 text-center mt-2">{progress}% complete</p>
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
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Import Successful!</h2>
            
            <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto mb-8">
              <div className="bg-white rounded-xl p-4">
                <div className="text-3xl font-bold text-blue-600">{results.total}</div>
                <div className="text-sm text-gray-600">Total Records</div>
              </div>
              <div className="bg-white rounded-xl p-4">
                <div className="text-3xl font-bold text-green-600">{results.imported}</div>
                <div className="text-sm text-gray-600">Imported</div>
              </div>
              <div className="bg-white rounded-xl p-4">
                <div className="text-3xl font-bold text-gray-400">{results.skipped}</div>
                <div className="text-sm text-gray-600">Skipped</div>
              </div>
            </div>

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
              className="bg-blue-600 hover:bg-blue-700 min-h-[44px]"
            >
              View Hospitals
            </Button>
          </div>
        )}

        {/* Instructions */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
          <h3 className="font-semibold text-amber-900 mb-3">CSV Format Requirements:</h3>
          <ul className="space-y-2 text-sm text-amber-800">
            <li>• Required columns: <strong>Facility Name</strong>, <strong>Address</strong>, <strong>City/Town</strong>, <strong>State</strong>, <strong>ZIP Code</strong></li>
            <li>• Optional: <strong>Telephone Number</strong>, <strong>Hospital Type</strong>, <strong>Emergency Services</strong></li>
            <li>• Emergency Services should be "Yes" or "No"</li>
            <li>• All imported records are marked as "verified"</li>
          </ul>
        </div>
      </div>
      </div>
    </>
  );
}