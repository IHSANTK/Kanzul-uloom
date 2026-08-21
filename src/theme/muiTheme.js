// MUI Theme configuration for Kanz al-Ulūm with default LTR layout
import { createTheme } from '@mui/material/styles';

export const getKanzTheme = (mode = 'light') => {
  const isDark = mode === 'dark';
  const isSepia = mode === 'sepia';
  
  const primaryFont = ['"Outfit"', '"Inter"', 'sans-serif'].join(',');
  const headingFont = ['"Outfit"', 'sans-serif'].join(',');

  let bgColor = '#FAF8F5'; // Soft cream
  let paperColor = '#FFFFFF';
  let textColor = '#1F2937';
  let secondaryTextColor = '#4B5563';

  if (isDark) {
    bgColor = '#0A1210';
    paperColor = '#121F1C';
    textColor = '#F1F5F9';
    secondaryTextColor = '#94A3B8';
  } else if (isSepia) {
    bgColor = '#F5EFE0';
    paperColor = '#EFE6D2';
    textColor = '#3A2E1D';
    secondaryTextColor = '#6B5A42';
  }

  return createTheme({
    direction: 'ltr',
    palette: {
      mode: isDark ? 'dark' : 'light',
      primary: {
        main: '#0F382C', // Deep Emerald
        light: '#1B5443',
        dark: '#08241C',
        contrastText: '#FFFFFF',
      },
      secondary: {
        main: '#D4AF37', // Warm Gold
        light: '#E6C454',
        dark: '#A88720',
        contrastText: '#0F382C',
      },
      background: {
        default: bgColor,
        paper: paperColor,
      },
      text: {
        primary: textColor,
        secondary: secondaryTextColor,
      },
      info: {
        main: '#1E40AF',
      },
      success: {
        main: '#15803D',
      },
      warning: {
        main: '#B45309',
      },
      error: {
        main: '#DC2626',
      }
    },
    typography: {
      fontFamily: primaryFont,
      h1: {
        fontFamily: headingFont,
        fontWeight: 800,
        fontSize: '2.5rem',
      },
      h2: {
        fontFamily: headingFont,
        fontWeight: 800,
        fontSize: '2rem',
      },
      h3: {
        fontFamily: headingFont,
        fontWeight: 700,
        fontSize: '1.65rem',
      },
      h4: {
        fontFamily: headingFont,
        fontWeight: 700,
        fontSize: '1.35rem',
      },
      h5: {
        fontFamily: headingFont,
        fontWeight: 600,
        fontSize: '1.15rem',
      },
      h6: {
        fontFamily: headingFont,
        fontWeight: 600,
        fontSize: '1rem',
      },
      body1: {
        fontFamily: primaryFont,
        fontSize: '1rem',
        lineHeight: 1.7,
      },
      body2: {
        fontFamily: primaryFont,
        fontSize: '0.92rem',
        lineHeight: 1.6,
      },
      button: {
        fontFamily: primaryFont,
        fontWeight: 700,
        textTransform: 'none',
      }
    },
    shape: {
      borderRadius: 10,
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            boxShadow: 'none',
            padding: '8px 20px',
            '&:hover': {
              boxShadow: '0 4px 12px rgba(15, 56, 44, 0.15)',
            }
          },
          containedPrimary: {
            background: 'linear-gradient(135deg, #0F382C 0%, #195242 100%)',
          },
          containedSecondary: {
            background: 'linear-gradient(135deg, #D4AF37 0%, #C5A059 100%)',
            color: '#0F382C',
            fontWeight: 700,
          }
        }
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(15, 56, 44, 0.08)',
            boxShadow: isDark 
              ? '0 4px 20px rgba(0,0,0,0.4)' 
              : '0 4px 20px rgba(15, 56, 44, 0.04)',
            transition: 'transform 0.25s ease, box-shadow 0.25s ease',
          }
        }
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: isDark ? '#0A1210' : '#0F382C',
            backgroundImage: 'none',
            boxShadow: '0 4px 20px rgba(0,0,0,0.12)'
          }
        }
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          }
        }
      }
    }
  });
};
