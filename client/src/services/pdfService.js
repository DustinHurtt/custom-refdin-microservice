import { jsPDF } from 'jspdf';

// Helper to fetch with timeout
async function fetchWithTimeout(url, timeout = 12000) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);
  
  try {
    const response = await fetch(url, { signal: controller.signal, mode: 'cors' });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    throw error;
  }
}

// Get proxy URL for CORS bypass
function getProxyImageUrl(url) {
  return `https://images.weserv.nl/?url=${encodeURIComponent(url)}&output=jpg&q=85`;
}

// Load image as data URL with proxy fallback
async function loadImageAsDataURL(src, useProxy = false) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    
    const tryUrls = useProxy ? [getProxyImageUrl(src), src] : [src, getProxyImageUrl(src)];
    let currentIndex = 0;

    const tryLoad = () => {
      if (currentIndex >= tryUrls.length) {
        reject(new Error('All image sources failed'));
        return;
      }

      img.onerror = () => {
        currentIndex++;
        if (currentIndex < tryUrls.length) {
          img.src = tryUrls[currentIndex];
        } else {
          reject(new Error('All image sources failed'));
        }
      };

      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          const maxWidth = 1600;
          const scale = Math.min(1, maxWidth / img.naturalWidth);
          
          canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
          canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
          
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          
          const dataURL = canvas.toDataURL('image/jpeg', 0.85);
          resolve({
            dataURL,
            width: canvas.width,
            height: canvas.height,
            usedProxy: currentIndex > 0
          });
        } catch (err) {
          currentIndex++;
          if (currentIndex < tryUrls.length) {
            img.src = tryUrls[currentIndex];
          } else {
            reject(err);
          }
        }
      };

      img.src = tryUrls[currentIndex];
    };

    tryLoad();
  });
}

// Main PDF generation function
export async function generatePDF({
  listings,
  options,
  onProgress,
  onStatusUpdate,
  onLog,
  setStatusCards,
  cancelFlag
}) {
  const { includeDesc, forceProxy } = options;

  // Create PDF
  const pdf = new jsPDF({
    unit: 'pt',
    format: 'letter',
    compress: true
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 48;
  const maxImageWidth = pageWidth - (margin * 2);
  let yPosition = margin;
  let isFirstPage = true;

  const startTimes = [];
  let successCount = 0;
  let errorCount = 0;

  // Initialize status cards
  const initialCards = listings.map((listing, i) => ({
    url: listing.url,
    title: listing.title || `Listing ${i + 1}`,
    status: 'pending',
    message: 'Waiting...'
  }));
  setStatusCards(initialCards);

  // Process each listing
  for (let i = 0; i < listings.length; i++) {
    if (cancelFlag()) {
      onLog('Generation cancelled by user', 'error');
      break;
    }

    const listing = listings[i];
    const startTime = Date.now();

    try {
      onLog(`Processing listing ${i + 1}...`, 'info');
      onStatusUpdate(i, { status: 'working', message: 'Processing...' });

      const title = listing.title || 'Listing';
      const image = listing.image;
      const description = listing.description;

      onStatusUpdate(i, { 
        status: 'working', 
        message: image ? 'Loading hero image...' : 'No image available',
        title 
      });

      let imageData = null;
      if (image) {
        try {
          imageData = await loadImageAsDataURL(image, forceProxy);
          if (imageData.usedProxy) {
            onLog(`Used proxy for image ${i + 1}`, 'info');
          }
          onStatusUpdate(i, { 
            status: 'working', 
            message: 'Embedding in PDF...',
            image 
          });
        } catch (err) {
          onLog(`Image failed for listing ${i + 1}: ${err.message}`, 'error');
          onStatusUpdate(i, { 
            status: 'working', 
            message: 'Continuing without image...' 
          });
        }
      }

      // Calculate space needed
      const imageHeight = imageData ? (maxImageWidth * (imageData.height / imageData.width)) : 0;
      const spaceNeeded = 30 + imageHeight + 40 + (includeDesc && description ? 60 : 0) + 40;

      // Add new page if needed
      if (!isFirstPage && yPosition + spaceNeeded > pageHeight - margin) {
        pdf.addPage();
        yPosition = margin;
      }

      // Add Miami Beach styled header
      pdf.setFillColor(0, 198, 255);
      pdf.rect(margin - 10, yPosition - 15, pageWidth - (margin * 2) + 20, 5, 'F');
      yPosition += 5;

      // Add title
      pdf.setFontSize(16);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 114, 255);
      const wrappedTitle = pdf.splitTextToSize(`🏖️ ${i + 1}. ${title}`, pageWidth - (margin * 2));
      pdf.text(wrappedTitle, margin, yPosition);
      yPosition += wrappedTitle.length * 20;

      // Add image with border
      if (imageData) {
        const scale = Math.min(1, maxImageWidth / imageData.width);
        const drawWidth = imageData.width * scale;
        const drawHeight = imageData.height * scale;
        
        // Add colorful border
        pdf.setDrawColor(0, 198, 255);
        pdf.setLineWidth(3);
        pdf.roundedRect(margin - 2, yPosition - 2, drawWidth + 4, drawHeight + 4, 8, 8, 'S');
        
        // Add image
        pdf.addImage(imageData.dataURL, 'JPEG', margin, yPosition, drawWidth, drawHeight);
        pdf.link(margin, yPosition, drawWidth, drawHeight, { url: listing.url });
        yPosition += drawHeight + 15;
      } else {
        // No image placeholder
        pdf.setFillColor(240, 240, 240);
        pdf.roundedRect(margin, yPosition, maxImageWidth, 120, 8, 8, 'F');
        pdf.setFontSize(12);
        pdf.setTextColor(150, 150, 150);
        pdf.text('🏠 Image not available', margin + maxImageWidth / 2, yPosition + 60, { align: 'center' });
        yPosition += 135;
      }

      // Add clickable URL
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(255, 0, 234);
      pdf.text('🔗 Click to view on Redfin:', margin, yPosition);
      yPosition += 15;
      pdf.setTextColor(0, 150, 255);
      const displayUrl = listing.url.length > 80 ? listing.url.slice(0, 80) + '...' : listing.url;
      pdf.textWithLink(displayUrl, margin + 5, yPosition, { url: listing.url });
      yPosition += 20;

      // Add description
      if (includeDesc && description) {
        pdf.setFillColor(240, 248, 255);
        pdf.roundedRect(margin - 5, yPosition - 5, pageWidth - (margin * 2) + 10, 45, 5, 5, 'F');
        pdf.setTextColor(60, 60, 60);
        pdf.setFontSize(9);
        pdf.setFont('helvetica', 'italic');
        const wrappedDesc = pdf.splitTextToSize(description, pageWidth - (margin * 2));
        pdf.text(wrappedDesc.slice(0, 3), margin, yPosition);
        yPosition += Math.min(wrappedDesc.length, 3) * 14 + 10;
      }

      // Add separator
      if (i < listings.length - 1) {
        pdf.setDrawColor(0, 198, 255);
        pdf.setLineWidth(2);
        pdf.line(margin, yPosition, pageWidth - margin, yPosition);
      }

      yPosition += 35;
      isFirstPage = false;

      onStatusUpdate(i, { 
        status: 'success', 
        message: 'Successfully added to PDF!' 
      });
      successCount++;

    } catch (error) {
      onLog(`Error processing listing ${i + 1}: ${error.message}`, 'error');
      onStatusUpdate(i, { 
        status: 'error', 
        message: `Failed: ${error.message}` 
      });
      errorCount++;
    }

    const endTime = Date.now();
    startTimes.push(endTime - startTime);
    onProgress(i + 1, listings.length, successCount, errorCount);
  }

  if (!cancelFlag() && successCount > 0) {
    try {
      onLog('🎨 Applying Miami Beach styling to PDF...', 'info');
      
      // Add footer to all pages
      const pageCount = pdf.internal.getNumberOfPages();
      for (let page = 1; page <= pageCount; page++) {
        pdf.setPage(page);
        pdf.setFontSize(8);
        pdf.setTextColor(150, 150, 150);
        pdf.text(
          `🏖️ Miami Beach Listings • Page ${page} of ${pageCount} • Generated ${new Date().toLocaleDateString()}`,
          pageWidth / 2,
          pageHeight - 20,
          { align: 'center' }
        );
      }
      
      onLog('📦 Generating PDF file...', 'info');
      const pdfBlob = pdf.output('blob');
      const link = document.createElement('a');
      link.href = URL.createObjectURL(pdfBlob);
      link.download = `Miami_Beach_Redfin_Listings_${new Date().toISOString().split('T')[0]}.pdf`;
      link.click();
      
      setTimeout(() => URL.revokeObjectURL(link.href), 5000);
      
      onLog(`✓ PDF generated successfully! 🎉`, 'success');
      onLog(`${successCount} listings added, ${errorCount} errors`, 'info');
    } catch (err) {
      onLog(`Error saving PDF: ${err.message}`, 'error');
      throw err;
    }
  }
}

