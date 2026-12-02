function quote(filename) {
  return `"${filename}"`;
}

export default {
  // format javascript related files
  '**/*.{cjs,js,jsx,json,md,mjs,ts,tsx,yaml,yml}': (filenames) => [
    `prettier --write ${filenames.map(quote).join(' ')}`,
  ],
};
