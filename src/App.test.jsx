import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('Operational intelligence portal', () => {
  it('renders the active findings by default', () => {
    render(<App />);

    expect(screen.getByText('Operational Integrity Overview')).toBeInTheDocument();
    expect(screen.getByText('Unauthorized SSH key insertion')).toBeInTheDocument();
  });

  it('switches into the empty state view', async () => {
    const user = userEvent.setup();
    render(<App />);

    const stateTabs = within(screen.getByRole('tablist', { name: 'Portal state' }));
    await user.click(stateTabs.getByRole('button', { name: 'Empty' }));

    expect(screen.getByText('No open findings')).toBeInTheDocument();
    expect(screen.getByText('No queued remediations')).toBeInTheDocument();
  });

  it('switches account-specific content', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.selectOptions(screen.getByRole('combobox', { name: 'Account' }), 'emea-cluster');

    expect(screen.getByText('Regional Compliance Overview')).toBeInTheDocument();
    expect(screen.getByText('VPN certificate nearing expiration')).toBeInTheDocument();
  });
});
