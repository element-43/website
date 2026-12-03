import type Social from './Social';

interface Company {
  availability: string;
  email: string;
  headline: string;
  intro: string[];
  legalName: string;
  location: string;
  name: string;
  registration: string;
  /** The Companies House number, as it appears on the register. */
  registrationNumber: string;
  social: Social;
  tagline: string;
}

export default Company;
