import React, { useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  AppBar,
  Box,
  Button,
  Container,
  IconButton,
  Link,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material';
import { ArrowDown, ArrowRight, BookOpen, ClipboardCheck, GraduationCap, Menu, Quote, ShieldCheck } from 'lucide-react';
import ThemeToggle from '../components/shared/ThemeToggle';

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'platform', label: 'The platform' },
  { id: 'assessment', label: 'Assessment' },
  { id: 'feedback', label: 'Student reviews' },
  { id: 'integrity', label: 'Integrity' },
  { id: 'technology', label: 'Technology' },
  { id: 'contact', label: 'Contact Us' },
];

const features = [
  {
    number: '01',
    icon: BookOpen,
    title: 'Learning, organised',
    description: 'Find your courses, keep track of assessments, and see your results in one clear workspace.',
  },
  {
    number: '02',
    icon: ClipboardCheck,
    title: 'Assessment, made clear',
    description: 'Lecturers create and manage exams. Students can focus on the work and review released results.',
  },
  {
    number: '03',
    icon: ShieldCheck,
    title: 'Integrity with context',
    description: 'Browser based monitoring helps lecturers review an attempt. Automated flags provide context for review, not a verdict.',
  },
];

const technologyGroups = [
  {
    eyebrow: 'THE PLATFORM',
    title: 'A connected learning workspace',
    description: 'The app brings course, exam, and result workflows together through a web interface and a shared data service.',
    tools: ['React', 'Material UI', 'Node.js', 'Express', 'MongoDB'],
  },
  {
    eyebrow: 'CAMERA SIGNALS',
    title: 'Several models, specific jobs',
    description: 'TensorFlow.js with COCO-SSD checks for people and cell phones. face-api.js checks for a face and face landmarks. Webcam access runs in the browser.',
    tools: ['TensorFlow.js', 'COCO-SSD', 'face-api.js', 'React Webcam'],
  },
  {
    eyebrow: 'LECTURER REVIEW',
    title: 'Signals kept in context',
    description: 'Tab activity and supported camera signals can be logged for a lecturer to review. Uploaded screenshots use Uploadcare; automated signals are not a misconduct verdict.',
    tools: ['Tab activity', 'Attempt logs', 'Uploadcare'],
  },
];

const studentReviews = [
  'Overall, Imizan is a very useful and effective platform for conducting online assessments. The interface is user-friendly, and the monitoring system helps ensure fairness during quizzes.',
  'The camera monitoring feature helps create a more disciplined and focused quiz environment.',
  'The camera monitoring helps maintain examination integrity and ensures a fair assessment process.',
];

export default function WelcomePage() {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const observers = sections.map(({ id }) => {
      const element = document.getElementById(id);
      if (!element) return null;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: '-25% 0px -60% 0px' },
      );
      observer.observe(element);
      return observer;
    });
    return () => observers.forEach((observer) => observer?.disconnect());
  }, []);

  const navLinks = sections.map(({ id, label }) => (
    <Link
      key={id}
      href={`#${id}`}
      onClick={() => setMenuOpen(false)}
      underline="none"
      sx={{
        color: activeSection === id ? 'primary.main' : 'text.secondary',
        fontWeight: activeSection === id ? 700 : 500,
        fontSize: '.9rem',
        px: 1.25,
        py: 1,
        borderRadius: 2,
        '&:hover': { color: 'primary.main', bgcolor: 'action.hover' },
      }}
    >
      {label}
    </Link>
  ));

  return (
    <Box sx={{ overflow: 'hidden', bgcolor: 'background.default' }}>
      <AppBar
        position="fixed"
        elevation={0}
        color="inherit"
        sx={{ bgcolor: 'background.default', borderBottom: '1px solid', borderColor: 'divider' }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ minHeight: 76, gap: 2 }}>
            <Stack direction="row" alignItems="center" spacing={1.2} sx={{ flexGrow: 1 }}>
              <Box sx={{ width: 36, height: 36, borderRadius: 2.5, bgcolor: 'primary.main', display: 'grid', placeItems: 'center', color: 'primary.contrastText' }}>
                <GraduationCap size={21} />
              </Box>
              <Typography fontWeight={800} letterSpacing="-.04em" fontSize="1.35rem">iMIZAN</Typography>
            </Stack>
            <Stack direction="row" spacing={0.5} sx={{ display: { xs: 'none', md: 'flex' } }}>{navLinks}</Stack>
            <ThemeToggle />
            <Button component={RouterLink} to="/auth/login" variant="contained" sx={{ borderRadius: 99, px: 2.5, display: { xs: 'none', sm: 'inline-flex' } }}>
              Sign in <ArrowRight size={16} style={{ marginLeft: 8 }} />
            </Button>
            <IconButton aria-label="Open navigation" onClick={() => setMenuOpen((open) => !open)} sx={{ display: { xs: 'inline-flex', md: 'none' } }}>
              <Menu size={21} />
            </IconButton>
          </Toolbar>
          {menuOpen && <Stack spacing={0.5} sx={{ pb: 2 }}>{navLinks}<Button component={RouterLink} to="/auth/login" variant="contained">Sign in</Button></Stack>}
        </Container>
      </AppBar>

      <Box id="home" sx={{ position: 'relative', pt: { xs: 15, md: 19 }, pb: { xs: 14, md: 20 }, scrollMarginTop: { xs: 9, md: 10 } }}>
        <Box aria-hidden sx={{ position: 'absolute', width: 600, height: 600, borderRadius: '50%', bgcolor: 'primary.main', opacity: 0.08, filter: 'blur(100px)', top: -180, right: -180 }} />
        <Container maxWidth="xl" sx={{ position: 'relative' }}>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr .9fr' }, gap: { xs: 6, md: 8 }, alignItems: 'center' }}>
            <Box>
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 3, color: 'primary.main' }}>
                <Box sx={{ width: 28, height: 1, bgcolor: 'currentColor' }} />
                <Typography variant="overline" fontWeight={700} letterSpacing=".18em">A better way to learn and assess</Typography>
              </Stack>
              <Typography component="h1" sx={{ fontSize: { xs: '3rem', sm: '4rem', lg: '5.3rem' }, lineHeight: 1.02, letterSpacing: '-.065em', fontWeight: 800, maxWidth: 730 }}>
                Your learning, <Box component="span" sx={{ color: 'primary.main' }}>in balance.</Box>
              </Typography>
              <Typography color="text.secondary" sx={{ fontSize: { xs: '1.05rem', md: '1.2rem' }, lineHeight: 1.8, maxWidth: 570, mt: 3 }}>
                Welcome to iMIZAN, a focused space for courses, assessments, and results. Everything you need to move forward, all in one place.
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 4 }}>
                <Button component={RouterLink} to="/auth/login" variant="contained" size="large" endIcon={<ArrowRight size={18} />} sx={{ borderRadius: 99, px: 3.5, py: 1.5 }}>Enter iMIZAN</Button>
                <Button component={RouterLink} to="/auth/register" variant="outlined" size="large" sx={{ borderRadius: 99, px: 3.5, py: 1.5 }}>Create an account</Button>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 4, color: 'text.secondary' }}>
                <ShieldCheck size={17} />
                <Typography variant="body2">A considered space for learning and fair assessment</Typography>
              </Stack>
            </Box>
            <Box sx={{ position: 'relative', maxWidth: 560, justifySelf: { md: 'end' }, width: '100%' }}>
              <Box sx={{ position: 'absolute', inset: '8% -5% -5% 12%', bgcolor: 'primary.main', opacity: 0.12, borderRadius: 8, transform: 'rotate(4deg)' }} />
              <Box sx={{ position: 'relative', overflow: 'hidden', width: '100%', minHeight: { xs: 390, md: 510 }, borderRadius: 6, p: { xs: 2.5, md: 4 }, bgcolor: 'primary.main', color: '#FFFFFF', boxShadow: (theme) => theme.shadows[12], background: (theme) => theme.palette.mode === 'dark' ? 'linear-gradient(145deg, #163b2a 0%, #10251c 100%)' : 'linear-gradient(145deg, #087447 0%, #064529 100%)' }}>
                <Box aria-hidden sx={{ position: 'absolute', width: 340, height: 340, border: '1px solid rgba(255,255,255,.12)', borderRadius: '50%', right: -100, top: -120 }} />
                <Box aria-hidden sx={{ position: 'absolute', width: 240, height: 240, border: '1px solid rgba(255,255,255,.1)', borderRadius: '50%', right: -50, top: -70 }} />
                <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ position: 'relative' }}>
                  <Stack direction="row" alignItems="center" spacing={1.2}><Box sx={{ width: 34, height: 34, bgcolor: 'rgba(255,255,255,.16)', borderRadius: 2, display: 'grid', placeItems: 'center' }}><GraduationCap size={19} /></Box><Typography fontWeight={700}>iMIZAN workspace</Typography></Stack>
                  <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#9BE5B1', boxShadow: '0 0 0 5px rgba(155,229,177,.16)' }} />
                </Stack>
                <Box sx={{ position: 'relative', mt: { xs: 5, md: 7 }, p: { xs: 2, md: 3 }, bgcolor: 'background.paper', color: 'text.primary', borderRadius: 4, boxShadow: 8 }}>
                  <Typography variant="overline" color="primary" fontWeight={700} letterSpacing=".12em">Your academic overview</Typography>
                  <Typography variant="h5" fontWeight={750} sx={{ mt: .5 }}>Keep your next step in view.</Typography>
                  <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5, mt: 3 }}>
                    {[['Courses', 'Your learning'], ['Assessments', 'What is coming up']].map(([title, caption], index) => (
                      <Box key={title} sx={{ p: 1.7, borderRadius: 3, bgcolor: 'action.hover' }}>
                        <Box sx={{ width: 32, height: 32, borderRadius: 2, display: 'grid', placeItems: 'center', bgcolor: index ? 'secondary.light' : 'success.light', color: index ? 'secondary.dark' : 'success.dark', mb: 1.4 }}>{index ? <ClipboardCheck size={17} /> : <BookOpen size={17} />}</Box>
                        <Typography fontWeight={700} fontSize=".9rem">{title}</Typography><Typography variant="caption" color="text.secondary">{caption}</Typography>
                      </Box>
                    ))}
                  </Box>
                  <Box sx={{ mt: 1.5, p: 1.7, border: '1px solid', borderColor: 'divider', borderRadius: 3, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box sx={{ width: 36, height: 36, borderRadius: 2.5, bgcolor: 'primary.main', color: 'primary.contrastText', display: 'grid', placeItems: 'center' }}><ShieldCheck size={18} /></Box>
                    <Box><Typography fontWeight={700} fontSize=".9rem">Thoughtful assessment</Typography><Typography variant="caption" color="text.secondary">Clear tools for students and lecturers</Typography></Box>
                  </Box>
                </Box>
                <Typography sx={{ position: 'absolute', bottom: 20, right: 24, opacity: .72, fontSize: '.8rem' }}>Learn · Prepare · Achieve</Typography>
              </Box>
            </Box>
          </Box>
          <Link href="#platform" underline="none" color="text.secondary" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, mt: { xs: 8, md: 10 }, fontSize: '.85rem' }}>
            Scroll to explore <ArrowDown size={16} />
          </Link>
        </Container>
      </Box>

      <Box id="platform" sx={{ py: { xs: 12, md: 18 }, bgcolor: 'action.hover', scrollMarginTop: { xs: 9, md: 10 } }}>
        <Container maxWidth="xl">
          <Typography variant="overline" color="primary" fontWeight={700} letterSpacing=".16em">One connected platform</Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 4, alignItems: 'end', mt: 1 }}>
            <Typography component="h2" sx={{ fontSize: { xs: '2.3rem', md: '3.6rem' }, letterSpacing: '-.05em', lineHeight: 1.08, fontWeight: 750 }}>A clearer path from class to assessment.</Typography>
            <Typography color="text.secondary" sx={{ fontSize: '1.05rem', lineHeight: 1.8, maxWidth: 540, pb: 0.5 }}>iMIZAN brings students, lecturers, and administrators into a shared academic workspace, with tools shaped around each role.</Typography>
          </Box>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2, mt: 6 }}>
            {features.map(({ number, icon: Icon, title, description }) => (
              <Box key={number} sx={{ p: { xs: 3, md: 4 }, bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', borderRadius: 5, minHeight: 245 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                  <Box sx={{ width: 46, height: 46, borderRadius: 3, bgcolor: 'primary.main', color: 'primary.contrastText', display: 'grid', placeItems: 'center' }}><Icon size={21} /></Box>
                  <Typography variant="overline" color="text.disabled" fontWeight={700}>{number}</Typography>
                </Stack>
                <Typography variant="h5" fontWeight={700} sx={{ mt: 4, mb: 1.5 }}>{title}</Typography>
                <Typography color="text.secondary" lineHeight={1.75}>{description}</Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      <Box id="assessment" sx={{ py: { xs: 12, md: 18 }, scrollMarginTop: { xs: 9, md: 10 } }}>
        <Container maxWidth="xl">
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.05fr .95fr' }, gap: { xs: 5, md: 10 }, alignItems: 'center' }}>
            <Box>
              <Typography variant="overline" color="primary" fontWeight={700} letterSpacing=".16em">Made for the whole academic journey</Typography>
              <Typography component="h2" sx={{ fontSize: { xs: '2.5rem', md: '3.8rem' }, letterSpacing: '-.055em', lineHeight: 1.06, fontWeight: 750, mt: 1.5 }}>The right tools for every role.</Typography>
              <Typography color="text.secondary" sx={{ mt: 2.5, fontSize: '1.05rem', lineHeight: 1.8, maxWidth: 560 }}>Students can join courses, take available exams, and follow released results. Lecturers can build assessments and review attempts. Administrators keep courses and access organised.</Typography>
              <Button component={RouterLink} to="/auth/register" variant="text" endIcon={<ArrowRight size={17} />} sx={{ mt: 3, px: 0 }}>Get started with iMIZAN</Button>
            </Box>
            <Box sx={{ position: 'relative', p: { xs: 3, md: 5 }, bgcolor: 'primary.main', color: 'primary.contrastText', borderRadius: 7, overflow: 'hidden' }}>
              <Box aria-hidden sx={{ position: 'absolute', width: 300, height: 300, bgcolor: 'common.white', opacity: 0.08, borderRadius: '50%', right: -120, top: -140 }} />
              <Typography variant="overline" sx={{ opacity: .72, letterSpacing: '.18em' }}>A shared academic workspace</Typography>
              <Stack spacing={2.5} sx={{ mt: 4, position: 'relative' }}>
                {['Courses and enrolments', 'Exams and question management', 'Results and lecturer review'].map((item, index) => (
                  <Stack key={item} direction="row" spacing={2} alignItems="center" sx={{ p: 2, borderRadius: 3, bgcolor: 'rgba(255,255,255,.12)' }}>
                    <Typography fontWeight={700} sx={{ opacity: .75, width: 25 }}>0{index + 1}</Typography><Typography fontWeight={600}>{item}</Typography>
                  </Stack>
                ))}
              </Stack>
            </Box>
          </Box>
        </Container>
      </Box>

      <Box id="feedback" sx={{ py: { xs: 12, md: 18 }, bgcolor: 'action.hover', scrollMarginTop: { xs: 9, md: 10 } }}>
        <Container maxWidth="xl">
          <Typography variant="overline" color="primary" fontWeight={700} letterSpacing=".16em">Student voices</Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr .8fr' }, gap: 3, alignItems: 'end', mt: 1 }}>
            <Typography component="h2" sx={{ fontSize: { xs: '2.4rem', md: '3.5rem' }, letterSpacing: '-.05em', lineHeight: 1.08, fontWeight: 750 }}>What students noticed.</Typography>
            <Typography color="text.secondary" sx={{ fontSize: '1.03rem', lineHeight: 1.8, maxWidth: 560 }}>A few positive reflections from students who tried iMIZAN for online assessments.</Typography>
          </Box>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2, mt: 5 }}>
            {studentReviews.map((review) => (
              <Box key={review} sx={{ p: { xs: 3, md: 3.5 }, border: '1px solid', borderColor: 'divider', borderRadius: 5, bgcolor: 'background.paper', minHeight: { md: 260 }, display: 'flex', flexDirection: 'column' }}>
                <Box sx={{ width: 42, height: 42, borderRadius: 3, bgcolor: 'success.light', color: 'success.dark', display: 'grid', placeItems: 'center', mb: 2.5 }}><Quote size={19} /></Box>
                <Typography component="blockquote" sx={{ m: 0, fontSize: { xs: '1rem', md: '1.05rem' }, lineHeight: 1.8, fontWeight: 550, flexGrow: 1 }}>
                  “{review}”
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ mt: 3, fontWeight: 600, letterSpacing: '.04em' }}>Anonymous student · iMIZAN survey</Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      <Box id="integrity" sx={{ py: { xs: 12, md: 16 }, bgcolor: '#152A20', color: '#F7FBF8', scrollMarginTop: { xs: 9, md: 10 } }}>
        <Container maxWidth="xl">
          <Box sx={{ maxWidth: 800 }}>
            <Typography variant="overline" sx={{ color: '#9BE5B1', fontWeight: 700, letterSpacing: '.16em' }}>Fairness deserves care</Typography>
            <Typography component="h2" sx={{ fontSize: { xs: '2.5rem', md: '3.8rem' }, letterSpacing: '-.05em', lineHeight: 1.08, fontWeight: 750, mt: 1.5 }}>Technology can support integrity. People bring the judgment.</Typography>
            <Typography sx={{ mt: 2.5, maxWidth: 700, color: 'rgba(255,255,255,.7)', fontSize: '1.05rem', lineHeight: 1.8 }}>For supported exams, browser based monitoring can record signals such as face detection or leaving the exam tab. These signals help lecturers understand an attempt and review it with context. They are not proof of misconduct on their own.</Typography>
            <Button component={RouterLink} to="/auth/login" variant="contained" size="large" endIcon={<ArrowRight size={18} />} sx={{ mt: 4, borderRadius: 99, px: 3.5, py: 1.5 }}>Sign in to your workspace</Button>
          </Box>
        </Container>
      </Box>

      <Box id="technology" sx={{ py: { xs: 12, md: 18 }, bgcolor: 'action.hover', scrollMarginTop: { xs: 9, md: 10 } }}>
        <Container maxWidth="xl">
          <Typography variant="overline" color="primary" fontWeight={700} letterSpacing=".16em">A little under the hood</Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr .8fr' }, gap: 3, alignItems: 'end', mt: 1 }}>
            <Typography component="h2" sx={{ fontSize: { xs: '2.4rem', md: '3.5rem' }, letterSpacing: '-.05em', lineHeight: 1.08, fontWeight: 750 }}>Technology that supports the experience.</Typography>
            <Typography color="text.secondary" sx={{ fontSize: '1.03rem', lineHeight: 1.8, maxWidth: 560 }}>A quick look at what iMIZAN uses, explained in terms of what each part does.</Typography>
          </Box>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2, mt: 5 }}>
            {technologyGroups.map((group, index) => (
              <Box key={group.eyebrow} sx={{ p: { xs: 3, md: 3.5 }, border: '1px solid', borderColor: 'divider', borderRadius: 5, bgcolor: 'background.paper', minHeight: { md: 310 } }}>
                <Typography variant="overline" color="primary" fontWeight={700} letterSpacing=".14em">{group.eyebrow}</Typography>
                <Typography variant="h5" fontWeight={750} sx={{ mt: 1, minHeight: { md: 58 } }}>{group.title}</Typography>
                <Typography color="text.secondary" sx={{ mt: 1.5, lineHeight: 1.75 }}>{group.description}</Typography>
                <Stack direction="row" flexWrap="wrap" useFlexGap gap={1} sx={{ mt: 2.5 }}>
                  {group.tools.map((tool) => (
                    <Box key={tool} component="span" sx={{ px: 1.2, py: .65, borderRadius: 99, bgcolor: index === 1 ? 'success.light' : 'action.hover', color: index === 1 ? 'success.dark' : 'text.secondary', fontSize: '.78rem', fontWeight: 650, lineHeight: 1.4 }}>{tool}</Box>
                  ))}
                </Stack>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      <Box id="contact" sx={{ py: { xs: 12, md: 17 }, scrollMarginTop: { xs: 9, md: 10 } }}>
        <Container maxWidth="xl">
          <Typography variant="overline" color="primary" fontWeight={700} letterSpacing=".16em">The people behind iMIZAN</Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 2, md: 3 }, mt: 1.5 }}>
            <Typography component="h2" sx={{ gridColumn: { md: '1 / -1' }, fontSize: { xs: '2.4rem', md: '3.4rem' }, letterSpacing: '-.05em', lineHeight: 1.1, fontWeight: 750, mb: 2 }}>Built with care by future technologists.</Typography>
            {[
              { name: 'Shamsul Kamal', degree: 'Final Year Computer Science Student', specialization: 'Specializing in Data Science', email: 'shamsulkamal1506@gmail.com', initials: 'SK', tint: 'success.light', ink: 'success.dark' },
              { name: 'Tunku Muhsin', degree: 'Final Year Computer Science Student', specialization: 'Specializing in Software Engineering', email: 'ttunkumuhsin@gmail.com', initials: 'TM', tint: 'secondary.light', ink: 'secondary.dark' },
            ].map((developer) => (
              <Box key={developer.email} sx={{ p: { xs: 3, md: 4 }, border: '1px solid', borderColor: 'divider', borderRadius: 5, bgcolor: 'background.paper' }}>
                <Stack direction="row" spacing={2.5} alignItems="center">
                  <Box sx={{ flexShrink: 0, width: { xs: 62, md: 76 }, height: { xs: 62, md: 76 }, borderRadius: 4, display: 'grid', placeItems: 'center', bgcolor: developer.tint, color: developer.ink, fontWeight: 800, fontSize: '1.2rem' }}>{developer.initials}</Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="h5" fontWeight={750}>{developer.name}</Typography>
                    <Typography color="text.secondary" sx={{ mt: .5 }}>{developer.degree}</Typography>
                    <Typography variant="body2" color="text.secondary">{developer.specialization}</Typography>
                    <Link href={`mailto:${developer.email}`} underline="hover" sx={{ display: 'inline-block', mt: 1.5, fontWeight: 600, overflowWrap: 'anywhere' }}>{developer.email}</Link>
                  </Box>
                </Stack>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      <Box component="footer" sx={{ py: 3, borderTop: '1px solid', borderColor: 'divider' }}>
        <Container maxWidth="xl"><Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} spacing={1}>
          <Typography fontWeight={800}>iMIZAN</Typography><Typography variant="body2" color="text.secondary">A focused space for learning and assessment.</Typography>
          <Stack direction="row" spacing={2}><Link component={RouterLink} to="/auth/login" underline="hover" color="text.secondary" variant="body2">Sign in</Link><Link component={RouterLink} to="/auth/register" underline="hover" color="text.secondary" variant="body2">Create account</Link></Stack>
        </Stack></Container>
      </Box>
    </Box>
  );
}
