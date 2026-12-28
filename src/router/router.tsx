import { createBrowserRouter, useParams, Navigate } from 'react-router';
import { useEffect } from 'react';

// Layouts
import MainLayout from '@/components/layout/MainLayout';
import ErrorBoundary from '@/components/ErrorBoundary';

// Pages
import LandingPage from '@/pages/landing/Landing';
import BookingPage from '@/pages/booking/Booking';
import ClientManagement from '@/pages/tools/ClientManagement';
import PipelineAnalytics from '@/pages/tools/PipelineAnalytics';
import ApplicantTracking from '@/pages/tools/ApplicantTracking';
import Careers from '@/pages/hire/Careers';
import JobApplication from '@/pages/hire/JobApplication';
import Healthcheck from '@/pages/healthcheck/Healthcheck';
import Tools from '@/pages/tools/Tools';
import ClarityHub from '@/pages/clarityb/ClarityHub';
import ClarityHubLanding from '@/pages/clarityb/ClarityHubLanding';
import Assessment from '@/pages/clarityb/Assessment';
import PeopleDashboard from '@/pages/dashboard/PeopleDashboard';
import Projects from '@/pages/projects/Project';
import Education from '@/pages/education/Education';
import Hire from '@/pages/hire/Hire';
import Privacy from '@/pages/legal/Privacy';
import Terms from '@/pages/legal/Terms';
import EditorialCaseStudy from '@/pages/casestudy/EditorialCaseStudy';
import Journal from '@/pages/journal/Journal';
import ServicePage, { CampaignPage, EnterprisePage } from '@/pages/services/ServicePage';

const WorkRoute = () => {
  const { slug } = useParams();
  const aliases = new Map([['homelink-gh','homelinkgh'],['beacon-app','beacon'],['faith-klinik','faithklinik'],['comerica-grc','enterprise-grc'],['huntington-risk','unified-risk-management']]);
  const canonical = slug ? aliases.get(slug) : undefined;
  return canonical ? <Navigate to={'/work/'+canonical} replace /> : <EditorialCaseStudy />;
};

const AppDeleteRedirect = () => {
  const { appName } = useParams();
  useEffect(() => {
    if (appName) {
      const deep = ['vaultlink', 'ministryhub', 'nativenest'];
      const deletionPage = deep.includes(appName) ? 'privacy/delete-data.html' : appName === 'columbus-ewes-harbor' ? 'account-deletion.html' : 'account/delete.html';
      window.location.href = `/${appName}/${deletionPage}`;
    }
  }, [appName]);
  return null;
};

const AppPrivacyRedirect = () => {
  const { appName } = useParams();
  useEffect(() => {
    if (appName) {
      window.location.href = `/${appName}/privacy-policy.html`;
    }
  }, [appName]);
  return null;
};

export const router = createBrowserRouter([
  {
    path: '/tools',
    element: <Tools />,
    errorElement: <ErrorBoundary />,
  },
  {
    path: '/clarityb',
    element: <ClarityHubLanding />,
    errorElement: <ErrorBoundary />,
  },
  {
    path: '/clarityb/dashboard',
    element: <ClarityHub />,
    errorElement: <ErrorBoundary />,
  },
  {
    path: '/clarityb/assessment',
    element: <Assessment />,
    errorElement: <ErrorBoundary />,
  },
  {
    path: '/clarityb/assessment/:id',
    element: <Assessment />,
    errorElement: <ErrorBoundary />,
  },
  {
    path: '/dashboard/contacts',
    element: <PeopleDashboard />,
    errorElement: <ErrorBoundary />,
  },
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <ErrorBoundary />,
    children: [
      {
        index: true,
        element: <LandingPage />,
      },
      { path: 'home', element: <LandingPage /> },
      { path: 'projects', element: <Projects /> },
      { path: 'work/:slug', element: <WorkRoute /> },
      { path: 'education', element: <Education /> },
      { path: 'hire', element: <Hire /> },
      { path: 'privacy', element: <Privacy /> },
      { path: 'terms', element: <Terms /> },
      { path: 'journal', element: <Journal /> },
      { path: 'journal/:slug', element: <Journal /> },
      { path: 'product-leadership', element: <ServicePage path="product-leadership" /> },
      { path: 'grc', element: <ServicePage path="grc" /> },
      { path: 'ai-governance', element: <ServicePage path="ai-governance" /> },
      { path: 'business-solutions', element: <ServicePage path="business-solutions" /> },
      { path: 'digital-solutions', element: <ServicePage path="digital-solutions" /> },
      { path: 'automation', element: <ServicePage path="automation" /> },
      { path: 'creative-studio', element: <ServicePage path="creative-studio" /> },
      { path: 'public-sector', element: <ServicePage path="public-sector" /> },
      { path: 'enterprise-advisory', element: <EnterprisePage /> },
      { path: '2027-business-growth', element: <CampaignPage /> },
      {
        path: 'booking',
        element: <BookingPage />,
      },
      {
        path: 'healthcheck',
        element: <Healthcheck />,
      },
      {
        path: 'doxa/admin/clients',
        element: <ClientManagement />,
      },
      {
        path: 'tools/pipeline-analytics',
        element: <PipelineAnalytics />,
      },
      {
        path: 'tools/applicants',
        element: <ApplicantTracking />,
      },
      {
        path: 'hire/careers',
        element: <Careers />,
      },
      {
        path: 'hire/apply/:jobId',
        element: <JobApplication />,
      },
      {
        path: 'delete/:appName',
        element: <AppDeleteRedirect />,
      },
      {
        path: 'privacy/:appName',
        element: <AppPrivacyRedirect />,
      },
    ],
  },
  {
    path: '*',
    element: <ErrorBoundary />,
  },
]);
