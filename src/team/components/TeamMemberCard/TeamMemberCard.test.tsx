import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

// components
import TeamMemberCard from './TeamMemberCard';

// test utilities
import { renderWithProviders } from '@test/utilities';

// types
import type { TeamMember } from '@/content/types';

const member: TeamMember = {
  avatar: 'avatars/someone.jpg',
  bio: ['A short bio.'],
  focus: 'Self-hosted models.',
  freeTime: 'Climbing.',
  id: 'someone',
  name: 'Someone Else',
  preferredOs: 'Linux',
  role: 'Engineer',
  skills: [{ id: 'languages', items: ['Go'], title: 'Languages' }],
  social: { gitHub: 'https://github.com/someone', linkedIn: 'https://linkedin.com/in/someone' },
};

describe('<TeamMemberCard />', () => {
  it('should render every detail a member has', () => {
    renderWithProviders(<TeamMemberCard member={member} />);

    expect(screen.getByRole('heading', { level: 4, name: 'Someone Else' })).toBeInTheDocument();
    expect(screen.getByText('Engineer')).toBeInTheDocument();
    expect(screen.getByText('Self-hosted models.')).toBeInTheDocument();
    expect(screen.getByText('Climbing.')).toBeInTheDocument();
    expect(screen.getByText('Linux')).toBeInTheDocument();
  });

  it('should always label the preferred OS, since it is mandatory', () => {
    renderWithProviders(<TeamMemberCard member={{ ...member, focus: undefined, freeTime: undefined }} />);

    expect(screen.getByText('Preferred OS')).toBeInTheDocument();
    expect(screen.getByText('Linux')).toBeInTheDocument();
  });

  it('should omit the optional details rather than leave empty labels', () => {
    renderWithProviders(<TeamMemberCard member={{ ...member, focus: undefined, freeTime: undefined }} />);

    expect(screen.queryByText('In their free time')).not.toBeInTheDocument();
    expect(screen.queryByText('Self-hosted models.')).not.toBeInTheDocument();
  });
});
