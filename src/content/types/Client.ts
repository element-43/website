interface Client {
  /**
   * Set to true only when the client cannot be named publicly. The name, the logo, the description and the
   * link are all withheld — a description would identify them as surely as a name — so the real ones can
   * safely stay in the data file.
   */
  anonymous?: boolean;
  /**
   * Who the client is, in a sentence. Omit it for a client under NDA.
   */
  description?: string;
  /**
   * What we built for them.
   */
  delivered: string;
  id: string;
  /**
   * Path to the client's logo, relative to the public directory and without a leading slash, so it still
   * resolves when the site is served from a sub-path.
   */
  logo?: string;
  /**
   * Set to 'dark' when the logo is a light mark designed for a dark background. The card then sits it on a
   * dark plate, rather than recolouring somebody else's trademark to suit ours.
   */
  logoBackground?: 'dark';
  name: string;
  sector: string;
  url?: string;
}

export default Client;
