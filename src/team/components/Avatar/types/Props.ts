interface Props {
  /**
   * Alternative text for the photo. Usually the member's name.
   */
  alt: string;
  className?: string;
  /**
   * Path to the photo, relative to the public directory and without a leading slash.
   */
  src: string;
}

export default Props;
