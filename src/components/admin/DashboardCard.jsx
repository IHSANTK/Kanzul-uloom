import React from 'react';
import { Card, CardContent, Typography, Box, Stack } from '@mui/material';

export const DashboardCard = ({ title, value, icon: Icon, color = '#0F382C', subtitle }) => {
  return (
    <Card
      sx={{
        height: '100%',
        borderRadius: 3,
        border: '1px solid rgba(15, 56, 44, 0.1)',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.03)',
        transition: 'transform 0.2s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 8px 25px rgba(15, 56, 44, 0.1)'
        }
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: -15,
          left: -15,
          width: 80,
          height: 80,
          borderRadius: '50%',
          bgcolor: `${color}15`,
          zIndex: 0
        }}
      />

      <CardContent sx={{ position: 'relative', zIndex: 1, p: 3 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={2}>
          <Box>
            <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600, mb: 0.5 }}>
              {title}
            </Typography>
            <Typography
              variant="h3"
              sx={{
                fontFamily: '"Amiri", serif',
                fontWeight: 700,
                color: color,
                lineHeight: 1
              }}
            >
              {value}
            </Typography>
            {subtitle && (
              <Typography variant="caption" sx={{ color: '#64748B', display: 'block', mt: 1 }}>
                {subtitle}
              </Typography>
            )}
          </Box>

          <Box
            sx={{
              width: 52,
              height: 52,
              borderRadius: 2.5,
              bgcolor: color,
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `0 6px 16px ${color}40`
            }}
          >
            {Icon && <Icon sx={{ fontSize: 28 }} />}
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
};
