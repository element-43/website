interface Slice {
  // state
  menuOpen: boolean;
  title: string | null;

  // actions
  closeMenu: () => void;
  openMenu: () => void;
  setTitle: (title: string | null) => void;
}

export default Slice;
