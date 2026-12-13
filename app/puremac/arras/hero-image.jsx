// Main page images also have AVIF files at every width in their srcset.
export default function HeroImage({ shot, ...props }) {
  return <picture className="hero-image">
    <source type="image/avif" srcSet={shot.srcSet.replaceAll(".webp", ".avif")} sizes={props.sizes ?? shot.sizes} />
    <img {...shot} {...props} />
  </picture>;
}
