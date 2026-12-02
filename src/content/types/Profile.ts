import type Social from './Social';

interface Profile {
  availability: string;
  company: string;
  email: string;
  headline: string;
  intro: string[];
  location: string;
  name: string;
  registration: string;
  social: Social;
  tagline: string;
}

export default Profile;
