import React, { useState, useRef } from 'react';
import {
  X,
  Upload,
  FileText,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Download,
  Sparkles,
  Database,
  Eye,
  Trash2,
  ShieldCheck,
  FileCode,
  Check,
  Layers,
} from 'lucide-react';
import { gameDataLayer } from '../utils/gameDataLayer';
import { ImportValidationReport, ImportRecordValidation } from '../types';
import { sound } from '../utils/sound';

interface GameImporterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImportComplete: (count: number) => void;
}

export const GameImporterModal: React.FC<GameImporterModalProps> = ({
  isOpen,
  onClose,
  onImportComplete,
}) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'preview' | 'export'>('upload');
  const [rawInputText, setRawInputText] = useState('');
  const [fileFormat, setFileFormat] = useState<'json' | 'csv'>('json');
  const [validationReport, setValidationReport] = useState<ImportValidationReport | null>(null);
  const [previewFilter, setPreviewFilter] = useState<'all' | 'valid' | 'errors' | 'warnings'>('all');
  const [isProcessing, setIsProcessing] = useState(false);
  const [importStatusMessage, setImportStatusMessage] = useState<string | null>(null);
  const [confirmClearCustom, setConfirmClearCustom] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  // Sample templates using official Steam CDN artwork
  const sampleJSON = `[
  {
    "id": "sample-elden-ring-sote",
    "title": "ELDEN RING Shadow of the Erdtree",
    "slug": "elden-ring-shadow-of-the-erdtree",
    "category": "RPG",
    "genres": ["RPG", "Action", "Open World"],
    "description": "Guided by Empyrean Miquella, players are summoned to the Land of Shadow, a place obscured by the Erdtree where the goddess Marika first set foot.",
    "developer": "FromSoftware Inc.",
    "publisher": "Bandai Namco Entertainment",
    "releaseDate": "2024-06-21",
    "releaseYear": 2024,
    "rating": 4.9,
    "reviewCount": 150000,
    "pricing": { "type": "Paid", "price": "$39.99" },
    "platforms": ["PC", "PlayStation", "Xbox"],
    "poster": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2778580/header.jpg",
    "logo": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2778580/logo.png",
    "officialUrl": "https://en.bandainamcoent.eu/elden-ring/elden-ring",
    "steam": "https://store.steampowered.com/app/2778580",
    "tags": ["Souls-like", "Open World", "Dark Fantasy", "RPG"]
  }
]`;

  const sampleCSV = `title,category,developer,publisher,releaseYear,price,platforms,poster,officialUrl,tags,description
"Hollow Knight: Silksong","Adventure","Team Cherry","Team Cherry",2025,"$29.99","PC, Nintendo Switch, PlayStation, Xbox","https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1030300/header.jpg","https://www.teamcherry.com.au/silksong","Metroidvania, Indie, Action, 2D","Play as Hornet, princess-protector of Hallownest, and adventure through a whole new kingdom."`;

  const handleLoadSample = (format: 'json' | 'csv') => {
    sound.playClick();
    setFileFormat(format);
    setRawInputText(format === 'json' ? sampleJSON : sampleCSV);
    setImportStatusMessage(`Sample ${format.toUpperCase()} template loaded. Click "Run Validation".`);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    sound.playClick();
    const isCsv = file.name.endsWith('.csv');
    setFileFormat(isCsv ? 'csv' : 'json');

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setRawInputText(content || '');
      setImportStatusMessage(
        `File "${file.name}" loaded (${(file.size / 1024).toFixed(1)} KB). Click "Run Validation".`
      );
    };
    reader.readAsText(file);
  };

  const handleRunValidation = () => {
    sound.playClick();
    if (!rawInputText.trim()) {
      sound.playError();
      setImportStatusMessage('Please paste data or upload a file first.');
      return;
    }

    setIsProcessing(true);
    setImportStatusMessage(null);

    try {
      let rawList: unknown[] = [];

      if (fileFormat === 'json') {
        const parsed = JSON.parse(rawInputText);
        if (Array.isArray(parsed)) {
          rawList = parsed;
        } else if (parsed && typeof parsed === 'object' && Array.isArray((parsed as { games?: unknown[] }).games)) {
          rawList = (parsed as { games: unknown[] }).games;
        } else if (parsed && typeof parsed === 'object') {
          rawList = [parsed];
        }
      } else {
        rawList = gameDataLayer.parseCSV(rawInputText);
      }

      if (!rawList.length) {
        sound.playError();
        setImportStatusMessage('No valid records could be parsed from input.');
        setIsProcessing(false);
        return;
      }

      const report = gameDataLayer.validateImportBatch(rawList);
      setValidationReport(report);
      setActiveTab('preview');
      sound.playSuccess();
    } catch (err: unknown) {
      sound.playError();
      setImportStatusMessage(
        `Parsing Error: ${err instanceof Error ? err.message : 'Invalid format syntax'}`
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCommitValid = () => {
    if (!validationReport) return;
    sound.playClick();

    const validGames = validationReport.records
      .filter((r) => r.isValid && r.game)
      .map((r) => r.game!);

    if (!validGames.length) {
      sound.playError();
      setImportStatusMessage('There are 0 valid records to import. Please resolve the errors.');
      return;
    }

    const { addedCount, totalCount } = gameDataLayer.commitImportedGames(validGames);
    sound.playSuccess();
    onImportComplete(addedCount);
    setImportStatusMessage(
      `Published ${addedCount} verified records. Catalog now contains ${(totalCount ?? 0).toLocaleString()} games.`
    );
  };

  const filteredRecords = (validationReport?.records || []).filter((r: ImportRecordValidation) => {
    if (previewFilter === 'valid') return r.isValid;
    if (previewFilter === 'errors') return !r.isValid;
    if (previewFilter === 'warnings') return r.warnings.length > 0;
    return true;
  });

  const handleExport = (format: 'json' | 'csv') => {
    sound.playClick();
    const content = format === 'json' ? gameDataLayer.exportAsJSON() : gameDataLayer.exportAsCSV();
    const blob = new Blob([content], { type: format === 'json' ? 'application/json' : 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gamehub-database-${new Date().toISOString().slice(0, 10)}.${format}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    sound.playSuccess();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#050508]/90 backdrop-blur-md flex items-center justify-center p-2.5 sm:p-4 md:p-6 animate-in fade-in duration-200">
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-5xl bg-[#0B0912] border border-[#38204F] rounded-2xl sm:rounded-3xl shadow-[0_0_60px_rgba(160,32,240,0.22)] my-auto z-10 max-h-[92vh] flex flex-col overflow-hidden">
        {/* Top Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-[#38204F] bg-[#100C18]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0B0912] border border-[#A020F0]/50 flex items-center justify-center shadow-[0_0_16px_rgba(160,32,240,0.3)]">
              <Database className="w-5 h-5 text-[#00D69A]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display font-black text-lg sm:text-xl text-white">
                  GAMEHUB Data Importer &amp; Validator
                </h2>
                <span className="px-2 py-0.5 rounded text-[10px] font-black bg-[#A020F0]/20 text-[#C45AFF] border border-[#A020F0]/40 uppercase tracking-wider">
                  Catalog Tool
                </span>
              </div>
              <p className="text-xs text-[#B8B4C2]">
                Import, validate, and export verified game records in JSON or CSV format.
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="p-2 rounded-xl bg-[#0B0912] hover:bg-[#1a112a] text-[#B8B4C2] hover:text-white border border-[#38204F] hover:border-[#A020F0] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 px-4 sm:px-6 pt-3 border-b border-[#38204F] bg-[#0B0912] overflow-x-auto">
          <button
            onClick={() => {
              sound.playTab();
              setActiveTab('upload');
            }}
            className={`pb-2.5 px-3 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'upload'
                ? 'border-[#00D69A] text-[#00D69A]'
                : 'border-transparent text-[#B8B4C2] hover:text-white'
            }`}
          >
            <Upload className="w-4 h-4" />
            <span>Import Dataset (JSON / CSV)</span>
          </button>

          <button
            onClick={() => {
              sound.playTab();
              setActiveTab('preview');
            }}
            className={`pb-2.5 px-3 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'preview'
                ? 'border-[#00D69A] text-[#00D69A]'
                : 'border-transparent text-[#B8B4C2] hover:text-white'
            }`}
          >
            <Eye className="w-4 h-4" />
            <span>Validation Report &amp; Preview</span>
            {validationReport && (
              <span
                className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-black tabular-nums ${
                  validationReport.validCount > 0
                    ? 'bg-[#00D69A]/15 text-[#00D69A] border border-[#00D69A]/40'
                    : 'bg-[#100C18] text-[#B8B4C2] border border-[#38204F]'
                }`}
              >
                {validationReport.validCount}/{validationReport.totalRecords}
              </span>
            )}
          </button>

          <button
            onClick={() => {
              sound.playTab();
              setActiveTab('export');
            }}
            className={`pb-2.5 px-3 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'export'
                ? 'border-[#00D69A] text-[#00D69A]'
                : 'border-transparent text-[#B8B4C2] hover:text-white'
            }`}
          >
            <Download className="w-4 h-4" />
            <span>Export Clean Database</span>
          </button>
        </div>

        {/* Tab 1: Upload & Input */}
        {activeTab === 'upload' && (
          <div className="p-4 sm:p-6 overflow-y-auto space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 p-3 bg-[#100C18] rounded-xl border border-[#38204F]">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-white">Quick Samples:</span>
                <button
                  onClick={() => handleLoadSample('json')}
                  className="px-2.5 py-1 rounded-lg bg-[#0B0912] hover:border-[#A020F0] text-xs font-semibold text-[#B8B4C2] hover:text-white border border-[#38204F] transition-colors cursor-pointer"
                >
                  Load Sample JSON
                </button>
                <button
                  onClick={() => handleLoadSample('csv')}
                  className="px-2.5 py-1 rounded-lg bg-[#0B0912] hover:border-[#A020F0] text-xs font-semibold text-[#B8B4C2] hover:text-white border border-[#38204F] transition-colors cursor-pointer"
                >
                  Load Sample CSV
                </button>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  accept=".json,.csv"
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3 py-1.5 rounded-lg bg-[#A020F0]/20 hover:bg-[#A020F0]/30 text-[#C45AFF] border border-[#A020F0]/50 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Choose File (.json / .csv)</span>
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-black uppercase tracking-wider text-[#B8B4C2] flex items-center gap-1.5">
                  <FileCode className="w-3.5 h-3.5 text-[#C45AFF]" />
                  <span>Paste Raw JSON or CSV Records</span>
                </label>
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-[#B8B4C2]/70">Format:</span>
                  <label className="inline-flex items-center gap-1 text-white cursor-pointer">
                    <input
                      type="radio"
                      name="fileFormat"
                      checked={fileFormat === 'json'}
                      onChange={() => setFileFormat('json')}
                      className="accent-[#00D69A]"
                    />
                    JSON
                  </label>
                  <label className="inline-flex items-center gap-1 text-white cursor-pointer">
                    <input
                      type="radio"
                      name="fileFormat"
                      checked={fileFormat === 'csv'}
                      onChange={() => setFileFormat('csv')}
                      className="accent-[#00D69A]"
                    />
                    CSV
                  </label>
                </div>
              </div>

              <textarea
                value={rawInputText}
                onChange={(e) => setRawInputText(e.target.value)}
                placeholder={
                  fileFormat === 'json'
                    ? '[\n  {\n    "title": "Example Game",\n    "category": "Action",\n    ...\n  }\n]'
                    : 'title,category,developer,price,platforms,poster,officialUrl\n"Example Game","Action","Developer","$19.99","PC","https://...","https://..."'
                }
                rows={12}
                className="w-full bg-[#050508] text-white font-mono text-xs rounded-xl p-3.5 border border-[#38204F] focus:outline-none focus:border-[#A020F0] focus:ring-1 focus:ring-[#A020F0] transition-all"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="text-xs text-[#B8B4C2]">
                {importStatusMessage && (
                  <span className="text-[#00D69A] font-medium">{importStatusMessage}</span>
                )}
              </div>

              <button
                onClick={handleRunValidation}
                disabled={isProcessing || !rawInputText.trim()}
                className="px-6 py-2.5 rounded-xl neon-glow-btn disabled:opacity-50 text-white text-xs sm:text-sm font-black tracking-wide flex items-center gap-2 transition-all active:scale-95 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{isProcessing ? 'Validating...' : 'Run Validation'}</span>
              </button>
            </div>
          </div>
        )}

        {/* Tab 2: Validation Report & Preview */}
        {activeTab === 'preview' && (
          <div className="p-4 sm:p-6 overflow-y-auto space-y-5">
            {validationReport ? (
              <>
                <div className="p-4 rounded-2xl bg-[#100C18] border border-[#38204F] space-y-3">
                  <div className="flex items-center justify-between border-b border-[#38204F] pb-2">
                    <h3 className="font-display font-black text-sm sm:text-base text-white flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#C45AFF]" />
                      <span>Import Validation Results</span>
                    </h3>
                    <span className="text-xs font-bold text-[#B8B4C2] font-mono tabular-nums">
                      Total Records:{' '}
                      <strong className="text-white">
                        {(validationReport?.totalRecords ?? 0).toLocaleString()}
                      </strong>
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
                    <div className="p-2.5 rounded-xl bg-[#00D69A]/10 border border-[#00D69A]/35 text-[#00D69A]">
                      <span className="text-[10px] font-bold uppercase block">Valid</span>
                      <span className="text-lg font-mono font-black tabular-nums">
                        {validationReport.validCount}
                      </span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#A020F0]/10 border border-[#A020F0]/35 text-[#C45AFF]">
                      <span className="text-[10px] font-bold uppercase block">Missing Poster</span>
                      <span className="text-lg font-mono font-black tabular-nums">
                        {validationReport.missingPosterCount}
                      </span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#0B0912] border border-[#38204F] text-[#B8B4C2]">
                      <span className="text-[10px] font-bold uppercase block">Missing Link</span>
                      <span className="text-lg font-mono font-black tabular-nums text-white">
                        {validationReport.missingOfficialUrlCount}
                      </span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-rose-950/30 border border-rose-500/35 text-rose-300">
                      <span className="text-[10px] font-bold uppercase block">Duplicates</span>
                      <span className="text-lg font-mono font-black tabular-nums">
                        {validationReport.duplicateCount}
                      </span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-rose-950/30 border border-rose-500/35 text-rose-300">
                      <span className="text-[10px] font-bold uppercase block">Invalid URL</span>
                      <span className="text-lg font-mono font-black tabular-nums">
                        {validationReport.invalidUrlCount}
                      </span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#A020F0]/15 border border-[#C45AFF]/40 text-[#C45AFF]">
                      <span className="text-[10px] font-bold uppercase block">Invalid Image</span>
                      <span className="text-lg font-mono font-black tabular-nums">
                        {validationReport.invalidImageCount}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-[#B8B4C2] mr-1">Filter:</span>
                    {(['all', 'valid', 'errors', 'warnings'] as const).map((filterType) => (
                      <button
                        key={filterType}
                        onClick={() => {
                          sound.playClick();
                          setPreviewFilter(filterType);
                        }}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold capitalize transition-colors cursor-pointer ${
                          previewFilter === filterType
                            ? 'bg-[#A020F0] text-white'
                            : 'bg-[#100C18] text-[#B8B4C2] hover:text-white border border-[#38204F]'
                        }`}
                      >
                        {filterType}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={handleCommitValid}
                    disabled={validationReport.validCount === 0}
                    className="px-5 py-2 rounded-xl bg-[#00D69A] hover:bg-[#00f0ac] disabled:opacity-50 text-[#050508] text-xs sm:text-sm font-black tracking-wide flex items-center gap-2 transition-all active:scale-95 cursor-pointer"
                  >
                    <Check className="w-4 h-4" />
                    <span>Publish {validationReport.validCount} Valid Records</span>
                  </button>
                </div>

                {importStatusMessage && (
                  <div className="p-3 rounded-xl bg-[#100C18] border border-[#00D69A]/40 text-xs text-[#00D69A] font-medium">
                    {importStatusMessage}
                  </div>
                )}

                <div className="border border-[#38204F] rounded-xl overflow-hidden bg-[#050508]">
                  <div className="overflow-x-auto max-h-[360px]">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#100C18] border-b border-[#38204F] text-[#B8B4C2] font-bold sticky top-0 z-10">
                        <tr>
                          <th className="p-2.5 w-12">#</th>
                          <th className="p-2.5">Status</th>
                          <th className="p-2.5">Title / Name</th>
                          <th className="p-2.5">Category</th>
                          <th className="p-2.5">Platforms</th>
                          <th className="p-2.5">Poster</th>
                          <th className="p-2.5">Official Link</th>
                          <th className="p-2.5">Validation Issues</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#38204F]/40 text-[#B8B4C2]">
                        {filteredRecords.length > 0 ? (
                          filteredRecords.map((rec) => (
                            <tr key={rec.rowNumber} className="hover:bg-[#100C18]/70 transition-colors">
                              <td className="p-2.5 text-[#B8B4C2]/60 font-mono tabular-nums">
                                {rec.rowNumber}
                              </td>
                              <td className="p-2.5">
                                {rec.isValid ? (
                                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#00D69A] bg-[#00D69A]/15 px-2 py-0.5 rounded border border-[#00D69A]/35">
                                    <CheckCircle2 className="w-3 h-3" />
                                    VALID
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-rose-300 bg-rose-950/50 px-2 py-0.5 rounded border border-rose-500/35">
                                    <XCircle className="w-3 h-3" />
                                    INVALID
                                  </span>
                                )}
                              </td>
                              <td className="p-2.5 font-bold text-white max-w-[160px] truncate">
                                {rec.game?.name || 'Untitled'}
                              </td>
                              <td className="p-2.5">{rec.game?.category}</td>
                              <td className="p-2.5 max-w-[120px] truncate">
                                {rec.game?.platforms.join(', ')}
                              </td>
                              <td className="p-2.5">
                                {rec.game?.images?.poster ? (
                                  <span className="text-[10px] text-[#00D69A]">Provided</span>
                                ) : (
                                  <span className="text-[10px] text-[#C45AFF]">Placeholder</span>
                                )}
                              </td>
                              <td className="p-2.5">
                                {rec.game?.stores?.officialWebsite ? (
                                  <span className="text-[10px] text-[#00D69A]">Official</span>
                                ) : (
                                  <span className="text-[10px] text-[#B8B4C2]/60">None</span>
                                )}
                              </td>
                              <td className="p-2.5 max-w-[240px]">
                                {rec.errors.length > 0 && (
                                  <div className="text-[10px] text-rose-300 font-medium">
                                    {rec.errors.map((e, idx) => (
                                      <div key={idx}>• {e.message}</div>
                                    ))}
                                  </div>
                                )}
                                {rec.warnings.length > 0 && (
                                  <div className="text-[10px] text-[#C45AFF] font-medium mt-0.5">
                                    {rec.warnings.map((w, idx) => (
                                      <div key={idx}>• {w.message}</div>
                                    ))}
                                  </div>
                                )}
                                {rec.isValid && rec.warnings.length === 0 && (
                                  <span className="text-[10px] text-[#00D69A]">All checks passed</span>
                                )}
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={8} className="p-8 text-center text-[#B8B4C2]">
                              No records match the current filter.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            ) : (
              <div className="p-12 text-center text-[#B8B4C2] space-y-3">
                <AlertTriangle className="w-10 h-10 text-[#C45AFF] mx-auto opacity-80" />
                <p className="text-sm font-bold text-white">No Validation Results Yet</p>
                <p className="text-xs text-[#B8B4C2] max-w-md mx-auto">
                  Go to the Import Dataset tab, paste or upload game records, and click Run Validation.
                </p>
                <button
                  onClick={() => setActiveTab('upload')}
                  className="px-4 py-2 rounded-xl neon-glow-btn text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Go to Import Tab
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Export & Database Maintenance */}
        {activeTab === 'export' && (
          <div className="p-4 sm:p-6 overflow-y-auto space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Export Panel */}
              <div className="p-5 rounded-2xl bg-[#100C18] border border-[#38204F] space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#0B0912] border border-[#A020F0]/50 flex items-center justify-center">
                    <Download className="w-4 h-4 text-[#00D69A]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-white">Export Cleaned Catalog</h3>
                    <p className="text-xs text-[#B8B4C2]">
                      Download complete dataset with verified schema.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    onClick={() => handleExport('json')}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-[#0B0912] hover:border-[#A020F0] border border-[#38204F] text-white text-xs font-black flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-[#C45AFF]" />
                    <span>Export JSON</span>
                  </button>

                  <button
                    onClick={() => handleExport('csv')}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-[#0B0912] hover:border-[#00D69A] border border-[#38204F] text-white text-xs font-black flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-[#00D69A]" />
                    <span>Export CSV</span>
                  </button>
                </div>
              </div>

              {/* Maintenance Panel */}
              <div className="p-5 rounded-2xl bg-[#100C18] border border-[#38204F] space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#0B0912] border border-[#38204F] flex items-center justify-center">
                    <Layers className="w-4 h-4 text-[#C45AFF]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-white">Database Status</h3>
                    <p className="text-xs text-[#B8B4C2]">
                      Total Active Games:{' '}
                      <strong className="text-white font-mono tabular-nums">
                        {(gameDataLayer.getAllGames()?.length ?? 0).toLocaleString()}
                      </strong>
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-[#B8B4C2] border-t border-[#38204F] pt-3">
                  <span>
                    Custom Imported:{' '}
                    <strong className="text-white font-mono tabular-nums">
                      {gameDataLayer.getCustomGames().length}
                    </strong>
                  </span>
                  {gameDataLayer.getCustomGames().length > 0 && (
                    <div className="flex items-center gap-2">
                      {confirmClearCustom ? (
                        <>
                          <button
                            onClick={() => {
                              gameDataLayer.clearCustomGames();
                              onImportComplete(0);
                              setConfirmClearCustom(false);
                              sound.playSuccess();
                            }}
                            className="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold cursor-pointer"
                          >
                            Confirm Reset
                          </button>
                          <button
                            onClick={() => setConfirmClearCustom(false)}
                            className="px-2.5 py-1 rounded-lg bg-[#0B0912] border border-[#38204F] text-[#B8B4C2] text-xs font-bold cursor-pointer"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => {
                            sound.playClick();
                            setConfirmClearCustom(true);
                          }}
                          className="px-3 py-1 rounded-lg bg-rose-950/60 hover:bg-rose-900/70 text-rose-300 border border-rose-500/40 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Reset Custom Data</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
