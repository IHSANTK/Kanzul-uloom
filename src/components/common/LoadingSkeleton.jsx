import React from 'react';
import { Skeleton, Grid, Card, CardContent, Box, Stack } from '@mui/material';

export const LoadingSkeleton = ({ type = 'books', count = 6 }) => {
  if (type === 'reading') {
    return (
      <Box sx={{ maxWidth: 840, mx: 'auto', p: 3 }}>
        <Skeleton variant="text" width="60%" height={50} sx={{ mb: 2 }} />
        <Skeleton variant="text" width="40%" height={30} sx={{ mb: 4 }} />
        <Skeleton variant="rectangular" height={300} sx={{ borderRadius: 3, mb: 3 }} />
        <Skeleton variant="text" height={24} sx={{ mb: 1 }} />
        <Skeleton variant="text" height={24} sx={{ mb: 1 }} />
        <Skeleton variant="text" height={24} width="80%" sx={{ mb: 3 }} />
        <Skeleton variant="rectangular" height={90} sx={{ borderRadius: 3 }} />
      </Box>
    );
  }

  return (
    <Grid container spacing={3}>
      {Array.from(new Array(count)).map((_, index) => (
        <Grid item xs={12} sm={6} md={4} key={index}>
          <Card sx={{ height: 380, borderRadius: 3 }}>
            <Skeleton variant="rectangular" height={180} />
            <CardContent>
              <Skeleton variant="text" height={32} sx={{ mb: 1 }} />
              <Skeleton variant="text" height={20} width="60%" sx={{ mb: 2 }} />
              <Skeleton variant="text" height={16} />
              <Skeleton variant="text" height={16} />
              <Skeleton variant="text" height={16} width="70%" />
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};
