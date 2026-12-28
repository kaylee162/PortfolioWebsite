/** Bold underlined link. Links to other sites open in a new tab. */
export default function TextLink({ href, className = '', children, ...props }) {
  const external = /^https?:/.test(href)
  return (
    <a
      href={href}
      className={`inline-block text-[20px] font-bold leading-[48px] underline decoration-[3px] underline-offset-[5px] ${className}`}
      {...props}
      {...(external && { target: '_blank', rel: 'noreferrer' })}
    >
      {children}
    </a>
  )
}
