import React from 'react';
import { Typography, Grid, Card, CardContent } from '@mui/material';

const Home: React.FC = () => {
    return (
        <Grid container spacing={4}>
            <Grid size={{ xs: 12 }}>
                <Typography variant="h2" component="h1" gutterBottom align="center">
                    Welcome to My Portfolio
                </Typography>
                <Typography variant="h5" align="center" color="text.secondary" paragraph>
                    A showcase of my projects, experiments, and technical writings.
                </Typography>
            </Grid>

            {/* Featured Items Placeholder */}
            <Grid size={{ xs: 12, md: 6 }}>
                <Card>
                    <CardContent>
                        <Typography variant="h5">Latest Project</Typography>
                        <Typography variant="body2">Project details coming soon...</Typography>
                    </CardContent>
                </Card>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
                <Card>
                    <CardContent>
                        <Typography variant="h5">Latest Blog</Typography>
                        <Typography variant="body2">Blog posts coming soon...</Typography>
                    </CardContent>
                </Card>
            </Grid>
        </Grid>
    );
};

export default Home;
