import { site } from '../config.js'

export default function Logo({ size = 40, className = '' }) {
  return (
    <img
      className={`logo ${className}`.trim()}
      src={site.logo}
      alt={`${site.name} logo`}
      width={size}
      height={size}
      draggable="false"
    />
  )
}
