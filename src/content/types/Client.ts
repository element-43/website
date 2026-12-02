interface Client {
  /**
   * Set to true only when the client cannot be named publicly. The sector is shown in place of the name, and
   * the name is never rendered, so the real one can safely stay in the data file for reference.
   */
  anonymous?: boolean;
  id: string;
  name: string;
  sector: string;
  /**
   * One line on what was delivered.
   */
  summary: string;
  url?: string;
}

export default Client;
