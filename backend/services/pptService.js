const PptxGenJS = require('pptxgenjs');

const THEMES = {
  Healthcare: {
    background: '0A2540',
    accent: '00B4D8',
    secondary: '90E0EF',
    text: 'FFFFFF',
    titleFont: 'Arial',
    bodyFont: 'Arial'
  },
  Finance: {
    background: '0D1B2A',
    accent: '00C896',
    secondary: '1A5276',
    text: 'FFFFFF',
    titleFont: 'Arial',
    bodyFont: 'Arial'
  },
  Food: {
    background: '1A0A00',
    accent: 'FF6B35',
    secondary: 'FF9F1C',
    text: 'FFFFFF',
    titleFont: 'Arial',
    bodyFont: 'Arial'
  },
  Education: {
    background: '1A1A4E',
    accent: 'FFD60A',
    secondary: '4361EE',
    text: 'FFFFFF',
    titleFont: 'Arial',
    bodyFont: 'Arial'
  },
  Technology: {
    background: '0D0221',
    accent: '9B5DE5',
    secondary: '00F5D4',
    text: 'FFFFFF',
    titleFont: 'Arial',
    bodyFont: 'Arial'
  },
  Default: {
    background: '0F172A',
    accent: '6366F1',
    secondary: '818CF8',
    text: 'FFFFFF',
    titleFont: 'Arial',
    bodyFont: 'Arial'
  }
};

const hexToObj = (hex) => {
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  return { r, g, b };
};

const generatePPT = async (pitchData) => {
  const pptx = new PptxGenJS();

  const theme = THEMES[pitchData.niche] || THEMES.Default;

  pptx.layout = 'LAYOUT_WIDE'; // 16:9
  pptx.author = 'PitchAI';
  pptx.company = pitchData.startupName || 'PitchAI';
  pptx.subject = `${pitchData.startupName} Pitch Deck`;

  pitchData.slides.forEach((slide, index) => {
    const pSlide = pptx.addSlide();

    // Background
    pSlide.background = { color: theme.background };

    // Accent bar on left
    pSlide.addShape(pptx.ShapeType.rect, {
      x: 0, y: 0, w: 0.08, h: '100%',
      fill: { color: theme.accent }
    });

    // Slide number
    pSlide.addShape(pptx.ShapeType.rect, {
      x: 9.5, y: 0, w: 0.5, h: 0.5,
      fill: { color: theme.accent + '44' }
    });
    pSlide.addText(`${index + 1}`, {
      x: 9.5, y: 0.1, w: 0.5, h: 0.3,
      fontSize: 10, color: theme.accent, bold: true, align: 'center'
    });

    // Emoji
    if (slide.emoji) {
      pSlide.addText(slide.emoji, {
        x: 0.2, y: 0.15, w: 0.7, h: 0.5,
        fontSize: 24, align: 'center'
      });
    }

    // Title
    const isTitle = index === 0;
    if (isTitle) {
      // Cover slide special layout
      pSlide.addShape(pptx.ShapeType.rect, {
        x: 0.08, y: '35%', w: '92%', h: 0.06,
        fill: { color: theme.accent }
      });
      pSlide.addText(pitchData.startupName || slide.title, {
        x: 0.5, y: '25%', w: 9.5, h: 1.5,
        fontSize: 48, bold: true, color: theme.text,
        fontFace: theme.titleFont, align: 'center'
      });
      pSlide.addText(slide.bullets[0] || slide.title, {
        x: 0.5, y: '50%', w: 9.5, h: 0.8,
        fontSize: 20, color: theme.accent,
        fontFace: theme.bodyFont, align: 'center'
      });
      if (slide.bullets[1]) {
        pSlide.addText(slide.bullets[1], {
          x: 0.5, y: '62%', w: 9.5, h: 0.5,
          fontSize: 14, color: theme.secondary,
          fontFace: theme.bodyFont, align: 'center'
        });
      }
    } else {
      // Regular slide
      // Title background strip
      pSlide.addShape(pptx.ShapeType.rect, {
        x: 0.08, y: 0, w: '92%', h: 1.1,
        fill: { color: '00000033' }
      });

      pSlide.addText(slide.title, {
        x: 0.2, y: 0.1, w: 9.5, h: 0.9,
        fontSize: 28, bold: true, color: theme.accent,
        fontFace: theme.titleFont
      });

      // Divider line
      pSlide.addShape(pptx.ShapeType.line, {
        x: 0.2, y: 1.15, w: 9.6, h: 0,
        line: { color: theme.accent + '66', width: 1 }
      });

      // Bullets
      if (slide.bullets && slide.bullets.length > 0) {
        const hasGraph = slide.graph && slide.graph.type && slide.graph.type !== 'null';
        const bulletWidth = hasGraph ? 4.5 : 9.5;

        slide.bullets.forEach((bullet, bIdx) => {
          pSlide.addText(`• ${bullet}`, {
            x: 0.3, y: 1.3 + bIdx * 0.85,
            w: bulletWidth, h: 0.75,
            fontSize: 14, color: theme.text,
            fontFace: theme.bodyFont,
            wrap: true
          });
        });
      }

      // Graph (simple representation as text box)
      if (slide.graph && slide.graph.type && slide.graph.type !== 'null' && slide.graph.data && slide.graph.data.length > 0) {
        pSlide.addShape(pptx.ShapeType.rect, {
          x: 5.1, y: 1.3, w: 4.7, h: 3.5,
          fill: { color: '00000033' },
          line: { color: theme.accent + '44', width: 1 }
        });

        pSlide.addText(`📊 ${slide.graph.type?.toUpperCase()} CHART`, {
          x: 5.2, y: 1.4, w: 4.5, h: 0.4,
          fontSize: 11, bold: true, color: theme.accent, align: 'center'
        });

        const dataRows = slide.graph.data.slice(0, 6);
        dataRows.forEach((row, rIdx) => {
          const label = row.name || row.label || row.month || row.year || `Item ${rIdx + 1}`;
          const value = row.value || row.amount || row.revenue || row.users || 0;
          pSlide.addText(`${label}: ${value}`, {
            x: 5.3, y: 1.9 + rIdx * 0.45, w: 4.4, h: 0.4,
            fontSize: 12, color: theme.text
          });
        });
      }

      // Image prompt as subtle footer text
      if (slide.imagePrompt) {
        pSlide.addText(slide.imagePrompt, {
          x: 0.2, y: 6.8, w: 9.6, h: 0.3,
          fontSize: 8, color: theme.secondary + '88', italic: true
        });
      }
    }

    // Footer
    pSlide.addText(pitchData.startupName || 'PitchAI', {
      x: 0.2, y: 7.1, w: 4, h: 0.25,
      fontSize: 9, color: theme.secondary + '99'
    });
    pSlide.addText('Confidential | Investor Presentation', {
      x: 5.5, y: 7.1, w: 4.5, h: 0.25,
      fontSize: 9, color: theme.secondary + '99', align: 'right'
    });
  });

  const buffer = await pptx.write({ outputType: 'nodebuffer' });
  return buffer;
};

module.exports = { generatePPT };
