import {
  describe, it, expect, vi, beforeEach, afterEach,
} from 'vitest';
import {
  render, screen, fireEvent, waitFor, within,
} from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import App from './App';
import Home from './components/Home';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Contact from './components/Contact';
import { darkTheme } from './theme/themes';

vi.mock('./components/ThemeToggler', () => ({
  default: () => <button type="button" aria-label="Toggle theme" />,
}));

const mockResponses = {
  'profile/navbar.json': {
    logo: { source: 'images/logo.svg', height: 38, width: 38 },
    sections: [
      { title: 'Home', href: '/' },
      { title: 'About', href: '/about' },
      { title: 'Skills', href: '/skills' },
      { title: 'Education', href: '/education' },
      { title: 'Projects', href: '/projects' },
      { title: 'Experience', href: '/experience' },
      { title: 'Resume', href: '/resume' },
      { title: 'Contact', href: '/contact' },
    ],
  },
  'profile/routes.json': {
    sections: [
      { component: 'About', path: '/about', headerTitle: 'About' },
      { component: 'Skills', path: '/skills', headerTitle: 'Skills' },
      { component: 'Education', path: '/education', headerTitle: 'Education' },
      { component: 'Projects', path: '/projects', headerTitle: 'Projects' },
      { component: 'Experience', path: '/experience', headerTitle: 'Experience & Learning' },
      { component: 'Resume', path: '/resume', headerTitle: 'Resume' },
      { component: 'Contact', path: '/contact', headerTitle: 'Contact' },
    ],
  },
  'profile/home.json': {
    greeting: "Hi, I'm",
    name: 'SRIARJUN.V',
    title: 'Aspiring Software Developer',
    roles: ['an Aspiring Software Developer'],
    status: 'Open to Internships & Software Dev Roles',
    tagline: 'B.Tech AI & Data Science student.',
    profileImage: 'images/about/profile.svg',
    resumePath: 'resume/Sriarjun_V_Resume.pdf',
    resumeFileName: 'Sriarjun_V_Resume.pdf',
  },
  'profile/social.json': {
    social: [
      { network: 'github', href: 'https://github.com/sriarjun2', label: 'GitHub' },
      { network: 'linkedin', href: 'https://www.linkedin.com/in/sri-arjun-46061a355', label: 'LinkedIn' },
      { network: 'leetcode', href: 'https://leetcode.com/u/sriarjun23/', label: 'LeetCode' },
    ],
  },
  'profile/about.json': {
    about: 'Aspiring software developer pursuing B.Tech AI & DS.',
    imageSource: 'images/about/profile.svg',
    highlights: [{ label: 'Degree', value: 'B.Tech – AI & Data Science' }],
  },
  'profile/skills.json': {
    intro: 'Core skills.',
    skills: [
      {
        title: 'Programming Languages',
        items: [{ icon: 'images/skills/java.png', title: 'Java' }],
      },
    ],
  },
  'profile/education.json': {
    education: [
      {
        title: '2024 – 2028',
        cardTitle: 'B.Tech – Artificial Intelligence & Data Science',
        cardSubtitle: 'V.S.B. Engineering College, Karur, Tamil Nadu',
        cardDetailedText: 'CGPA: 7.67',
        coursework: ['Data Structures'],
      },
    ],
  },
  'profile/experiences.json': {
    intro: 'Learning journey.',
    experiences: [
      {
        title: 'Tata Consultancy Services (TCS) Certification',
        subtitle: 'Tata Consultancy Services',
        workType: 'Certification',
        dateText: 'Issued Jan 2026',
        workDescription: ['Foundational software engineering methodologies.'],
      },
    ],
  },
  'profile/projects.json': {
    projects: [
      {
        image: 'images/projects/smart-expense-tracker.svg',
        title: 'Smart Expense Tracker',
        bodyText: 'Personal expense tracking application.',
        links: [{ text: 'GitHub', href: 'https://github.com/sriarjun2/smart_expense_tracker' }],
        tags: ['GitHub'],
      },
      {
        image: 'images/projects/ml-reproducibility.svg',
        title: 'ML Experiment Comparison & Reproducibility Platform',
        bodyText: 'Compare ML experiments.',
        statusNote: 'Repository URL pending',
        links: [],
        tags: ['Python'],
      },
    ],
  },
  'profile/contact.json': {
    intro: 'Get in touch.',
    email: 'sriarjun185@gmail.com',
    personalEmail: 'arjunvenkadesh8@gmail.com',
    location: 'Salem / Karur, Tamil Nadu, India',
    formspreeEndpoint: '',
    integrationNote: 'No backend email service is configured yet.',
    profiles: [
      { name: 'GitHub', handle: 'github.com/sriarjun2', href: 'https://github.com/sriarjun2' },
    ],
  },
  'profile/resume.json': {
    filePath: 'resume/Sriarjun_V_Resume.pdf',
    fileName: 'Sriarjun_V_Resume.pdf',
    note: 'Editable path note.',
    profile: {
      name: 'SRIARJUN.V',
      headline: 'AI & Data Science Student',
      location: 'Salem, Tamil Nadu',
      email: 'sriarjun185@gmail.com',
      personalEmail: 'arjunvenkadesh8@gmail.com',
      phone: '+91 8248045944',
      summary: 'B.Tech student summary.',
      education: {
        degree: 'B.Tech – Artificial Intelligence & Data Science',
        college: 'V.S.B. Engineering College, Karur, Tamil Nadu',
        cgpa: '7.67',
        expectedGraduation: '2028',
      },
      skills: [{ group: 'Languages', items: 'Java, Python' }],
      certifications: [{ title: 'TCS Certification', date: 'Jan 2026', detail: 'Foundational cert.' }],
      coursework: ['Data Structures'],
    },
  },
};

function renderWithProviders(ui) {
  return render(
    <ThemeProvider theme={darkTheme}>
      <MemoryRouter>
        {ui}
      </MemoryRouter>
    </ThemeProvider>,
  );
}

describe('Portfolio App', () => {
  beforeEach(() => {
    window.scrollTo = vi.fn();
    global.fetch = vi.fn((url) => {
      const payload = mockResponses[url] || { sections: [] };
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve(payload),
      });
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders App shell, navbar links, and hero content', async () => {
    const { container } = render(<App />);
    expect(container.querySelector('.App')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /SRIARJUN\.V/i })).toBeInTheDocument();
    });

    const nav = screen.getByRole('navigation');
    const toggleBtn = within(nav).getByRole('button', { name: /Toggle navigation/i, hidden: true });
    fireEvent.click(toggleBtn);

    ['Home', 'About', 'Skills', 'Education', 'Projects', 'Experience', 'Resume', 'Contact'].forEach(
      (label) => {
        expect(within(nav).getByRole('link', { name: label })).toBeInTheDocument();
      },
    );
  });

  it('renders Home hero with SRIARJUN.V introduction and CTAs', async () => {
    renderWithProviders(<Home />);
    await waitFor(() => {
      expect(screen.getByText('SRIARJUN.V')).toBeInTheDocument();
    });
    expect(screen.getByText('Aspiring Software Developer')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /View Projects/i })).toHaveAttribute('href', '/projects');
    expect(screen.getByRole('link', { name: /Download Resume/i })).toHaveAttribute(
      'href',
      '/resume/Sriarjun_V_Resume.pdf',
    );
  });

  it('renders About, Skills, Education, Experience, and Projects sections', async () => {
    renderWithProviders(<About header="About" />);
    await waitFor(() => {
      expect(screen.getByText(/B\.Tech – AI & Data Science/i)).toBeInTheDocument();
    });

    renderWithProviders(<Skills header="Skills" />);
    await waitFor(() => {
      expect(screen.getByText('Programming Languages')).toBeInTheDocument();
    });

    renderWithProviders(<Education header="Education" />);
    await waitFor(() => {
      expect(screen.getByText(/V\.S\.B\. Engineering College/i)).toBeInTheDocument();
    });

    renderWithProviders(<Experience header="Experience & Learning" />);
    await waitFor(() => {
      expect(screen.getByText(/Tata Consultancy Services \(TCS\) Certification/i)).toBeInTheDocument();
    });

    renderWithProviders(<Projects header="Projects" />);
    await waitFor(() => {
      expect(screen.getByText('Smart Expense Tracker')).toBeInTheDocument();
    });
    expect(screen.getByRole('link', { name: /GitHub/i })).toHaveAttribute(
      'href',
      'https://github.com/sriarjun2/smart_expense_tracker',
    );
    expect(screen.getByText('Repository URL pending')).toBeInTheDocument();
  });

  it('renders Resume page with download button and preview', async () => {
    renderWithProviders(<Resume header="Resume" />);
    await waitFor(() => {
      expect(screen.getByRole('link', { name: /Download Resume \(PDF\)/i })).toBeInTheDocument();
    });
    expect(screen.getByText(/V\.S\.B\. Engineering College/i)).toBeInTheDocument();
  });

  it('shows honest integration notice instead of fake success on Contact form submit', async () => {
    renderWithProviders(<Contact header="Contact" />);
    await waitFor(() => {
      expect(screen.getByLabelText('Name')).toBeInTheDocument();
    });

    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Recruiter' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'recruiter@example.com' } });
    fireEvent.change(screen.getByLabelText('Subject'), { target: { value: 'Internship' } });
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Hello!' } });
    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));

    await waitFor(() => {
      expect(screen.getByText(/No backend email service is configured yet/i)).toBeInTheDocument();
    });
    expect(screen.getByRole('link', { name: /Open in Email App/i })).toBeInTheDocument();
  });
});
