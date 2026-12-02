// data
import clients from '@/content/data/clients.json';

// types
import type { Client } from '@/content/types';

// A JSON import widens string literals, so `logoBackground` arrives as `string` rather than `'dark'`. The
// assertion is only covering that widening; every other field still has to match.
const CLIENTS: Client[] = clients as Client[];

export default CLIENTS;
