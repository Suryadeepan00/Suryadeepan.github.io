import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

describe('Suryadeepan S Portfolio', () => {
  test('renders profile, portrait, resume, projects, blog, and contact sections', () => {
    render(<App />);

    expect(screen.getAllByText(/Suryadeepan S/i).length).toBeGreaterThan(0);
    expect(
      screen.getByAltText(/Portrait of Suryadeepan S, Java Backend and Full Stack Developer/i)
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /QueueWise — Queue Management API/i })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Student Enquiry & Demo Booking System/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Heart Disease Prediction Using Predictive Modeling/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /P\.L\.U\.T\.O — Personal Life Utility and Task Organizer/i })
    ).toBeInTheDocument();

    expect(screen.getAllByText(/VEI Technologies/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Excel Engineering College/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Oracle Java Foundations Certification/i)).toBeInTheDocument();
    expect(screen.getByText(/MySQL Certification/i)).toBeInTheDocument();

    expect(screen.getAllByText(/suryadeepan18@gmail\.com/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/\+91 8300877437/i).length).toBeGreaterThan(0);
  });

  test('filters projects by technology stack', () => {
    render(<App />);

    const pythonTab = screen.getAllByRole('tab', { name: 'Python & AI' })[0];
    fireEvent.click(pythonTab);

    expect(
      screen.getByRole('heading', { name: /P\.L\.U\.T\.O — Personal Life Utility and Task Organizer/i })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: /QueueWise — Queue Management API/i })
    ).not.toBeInTheDocument();

    const allTab = screen.getAllByRole('tab', { name: 'All' })[0];
    fireEvent.click(allTab);
    expect(screen.getByRole('heading', { name: /QueueWise — Queue Management API/i })).toBeInTheDocument();
  });

  test('opens project architecture modal and blog article modal', () => {
    render(<App />);

    const archButtons = screen.getAllByRole('button', { name: /Architecture & API/i });
    fireEvent.click(archButtons[0]);
    const projectDialog = screen.getByRole('dialog');
    expect(within(projectDialog).getByText(/Layered Architecture/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Close project details/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    const readButtons = screen.getAllByRole('button', { name: /Read Article/i });
    fireEvent.click(readButtons[0]);
    const blogDialog = screen.getByRole('dialog');
    expect(within(blogDialog).getByText(/QueueSseService\.java/i)).toBeInTheDocument();
  });

  test('simulates QueueWise token issuance and SSE log updates', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /\+ Issue Token/i }));
    expect(screen.getByText('T-104')).toBeInTheDocument();
    expect(screen.getByRole('log')).toHaveTextContent('token.issued');
  });
});
