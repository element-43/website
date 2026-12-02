interface Client {
  /**
   * True when the client cannot be named publicly. The sector is shown in place of the name.
   */
  anonymous: boolean;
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
