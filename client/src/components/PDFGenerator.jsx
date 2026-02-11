import React, { useState } from 'react';
import { generatePDF } from '../services/pdfService';

function PDFGenerator({ 
  listings, 
  pdfOptions, 
  onOptionsChange,
  onGenerateStart,
  onGenerateEnd,
  onProgress,
  onStatusUpdate,
  onLog,
  setStatusCards
}) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [cancelFlag, setCancelFlag] = useState(false);

  const handleGenerate = async () => {
    if (listings.length === 0) {
      onLog('No listings to generate PDF from', 'error');
      return;
    }

    setIsGenerating(true);
    setCancelFlag(false);
    onGenerateStart();
    setStatusCards([]);
    onLog(`Starting PDF generation for ${listings.length} listing(s)...`, 'info');

    try {
      await generatePDF({
        listings,
        options: pdfOptions,
        onProgress,
        onStatusUpdate,
        onLog,
        setStatusCards,
        cancelFlag: () => cancelFlag
      });

      if (!cancelFlag) {
        onLog('✓ PDF generated successfully! 🎉', 'success');
      }
    } catch (error) {
      onLog(`PDF generation failed: ${error.message}`, 'error');
    } finally {
      setIsGenerating(false);
      onGenerateEnd();
    }
  };

  const handleCancel = () => {
    setCancelFlag(true);
    onLog('Cancelling after current listing...', 'info');
  };

  return (
    <div className="pdf-generator">
      <div className="section-header">
        <h3>📄 Generate PDF</h3>
      </div>

      <div className="pdf-options">
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={pdfOptions.includeDesc}
            onChange={(e) => onOptionsChange({ ...pdfOptions, includeDesc: e.target.checked })}
            disabled={isGenerating}
          />
          <span>Include property descriptions</span>
        </label>

        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={pdfOptions.forceProxy}
            onChange={(e) => onOptionsChange({ ...pdfOptions, forceProxy: e.target.checked })}
            disabled={isGenerating}
          />
          <span>Force image proxy (if images fail to load)</span>
        </label>
      </div>

      <div className="button-group">
        <button
          onClick={handleGenerate}
          disabled={isGenerating || listings.length === 0}
          className="btn-generate"
        >
          {isGenerating ? '⏳ Generating PDF...' : '🎨 Generate PDF'}
        </button>

        {isGenerating && (
          <button
            onClick={handleCancel}
            className="btn-cancel"
          >
            ❌ Cancel
          </button>
        )}
      </div>

      {listings.length === 0 && (
        <p className="info-message">
          Add some listings above to generate a PDF
        </p>
      )}
    </div>
  );
}

export default PDFGenerator;

