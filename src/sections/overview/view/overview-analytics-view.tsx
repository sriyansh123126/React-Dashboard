import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';
import LinearProgress from '@mui/material/LinearProgress';

import { DashboardContent } from 'src/layouts/dashboard';

import { AnalyticsCurrentVisits } from '../analytics-current-visits';
import { AnalyticsWebsiteVisits } from '../analytics-website-visits';
import { AnalyticsWidgetSummary } from '../analytics-widget-summary';
import { AnalyticsConversionRates } from '../analytics-conversion-rates';

// ----------------------------------------------------------------------

export function OverviewAnalyticsView() {
  return (
    <DashboardContent maxWidth="xl">
      <Typography variant="h4" sx={{ mb: { xs: 3, md: 5 } }}>
        Hi, Sriyansh Rajput 👋
      </Typography>
      <Typography sx={{ color: 'text.secondary' }}>
  Frontend Developer | React JS | JavaScript | Tailwind CSS
       </Typography>
       <Typography
         sx={{
            color: 'text.secondary',
            mb: 4,
            maxWidth: 700,
           }}
        > 
           Passionate Frontend Developer focused on creating modern,
          responsive and user-friendly web applications using React JS.
        </Typography>

      <Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <AnalyticsWidgetSummary
            title="Projects Completed"
            percent={100}
            total={10}
            icon={<img alt="Projects" src="/assets/icons/glass/ic-glass-bag.svg" />}
            chart={{
              categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
              series: [22, 8, 35, 50, 82, 84, 77, 12],
          }}
        />
      </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <AnalyticsWidgetSummary
             title="Technologies Learned"
             percent={100}
             total={8}
             color="secondary"
             icon={<img alt="Tech" src="/assets/icons/glass/ic-glass-users.svg" />}
             chart={{
               categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
               series: [56, 47, 40, 62, 73, 30, 23, 54],
          }}
        />
      </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <AnalyticsWidgetSummary
           title="Certificates"
           percent={100}
           total={10}
           color="warning"
           icon={<img alt="Certificates" src="/assets/icons/glass/ic-glass-buy.svg" />}
           chart={{
            categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
            series: [40, 70, 50, 28, 70, 75, 7, 64],
          }}
        />
      </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <AnalyticsWidgetSummary
            title="GitHub Repositories"
            percent={100}
            total={30}
            color="error"
            icon={<img alt="Github" src="/assets/icons/glass/ic-glass-message.svg" />}
            chart={{
             categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
             series: [56, 30, 23, 54, 47, 40, 62, 73],
          }}
        />
      </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <AnalyticsCurrentVisits
            title="Skills"
            chart={{
              series: [
                
                  { label: 'React JS', value: 40 },
                  { label: 'JavaScript', value: 30 },
                  { label: 'HTML/CSS', value: 20 },
                  { label: 'Tailwind', value: 10 }   
              ],
            }}
          />
        </Grid>
        </Grid>

            <Grid size={{ xs: 12, md: 6, lg: 8 }}>
              <AnalyticsWebsiteVisits
                title="Learning Process"
                subheader="Frontend Development Progress"
                chart={{
                  categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
                  series: [
                    {
                      name: 'Frontend Development',
                      data: [10, 20, 30, 40, 55, 65, 75, 85, 95],
                    },
                    {
                      name: 'Projects Built',
                      data: [2, 4, 3, 4, 5, 6, 7, 8, 10],
                     },
                   ],
                }}
             />
            </Grid>
             

        <Grid size={{ xs: 12, md: 6, lg: 8 }}>
          <AnalyticsConversionRates
            title="My Projects"
            subheader="Projects Built Using React JS"
            chart={{
              categories: [
                'Portfolio',
                'Task Manager',
                'Weather App',
                'E-Commerce',
                'Blog App',
              ],
              series: [
                {
                  name: 'Completion %',
                  data: [100, 95, 90, 85, 80],
                },
                {
                  name: 'Difficulty Level',
                  data: [60, 75, 50, 90, 40],
                },
              ],
            }}
              />
        </Grid>

       <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <Card>
              <CardContent>
                 <Typography variant="h5" gutterBottom>
                  Technical Skills
                 </Typography>

                 <Typography>React JS - 85%</Typography>
                 <LinearProgress variant="determinate" value={85} sx={{ mb: 2 }} />

                 <Typography>JavaScript - 90%</Typography>
                 <LinearProgress variant="determinate" value={90} sx={{ mb: 2 }} />

                 <Typography>Tailwind CSS - 85%</Typography>
                 <LinearProgress variant="determinate" value={85} sx={{ mb: 2 }} />

                 <Typography>HTML/CSS - 95%</Typography>
                 <LinearProgress variant="determinate" value={95} sx={{ mb: 2 }} />

                 <Typography>Node JS - 70%</Typography>
                 <LinearProgress variant="determinate" value={70} />
              </CardContent>
          </Card>
        </Grid>
        

      
        <Grid>
          <Grid size={{ xs: 12, md: 6, lg: 4 }}>
            <Card>
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  Contact Information
                </Typography>

                <Typography>Email: sriyansh@example.com</Typography>
                <Typography>Location: Gurgaon, India</Typography>
                <Typography>Role: Frontend Developer</Typography>
                <Typography>React JS | JavaScript | Tailwind CSS</Typography>
              </CardContent>
            </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <Card>
            <CardContent>
              <Typography variant="h5" gutterBottom>
                Achievements
              </Typography>

              <Typography>🏆 10+ Projects Completed</Typography>
              <Typography>📜 10 Certifications</Typography>
              <Typography>💻 30 GitHub Repositories</Typography>
              <Typography>🚀 React JS Developer</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 8 }}>
          <Card>
            <CardContent>
              <Typography variant="h5" gutterBottom>
                Future Goals
              </Typography>

              <Typography>• Master Advanced React Patterns</Typography>
              <Typography>• Learn Next.js</Typography>
              <Typography>• Build Full Stack Applications</Typography>
              <Typography>• Get Frontend Developer Role</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </DashboardContent>
  );
}
