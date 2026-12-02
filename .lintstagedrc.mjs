function quote(filename) {
  return `"${filename}"`;
}

export default {
  // format javascript related files
  '**/*.{cjs,js,jsx,json,mjs,ts,tsx}': (filenames) => [`prettier --write ${filenames.map(quote).join(' ')}`],
};
