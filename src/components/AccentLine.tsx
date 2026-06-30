interface AccentLineProps {
  className?: string
  align?: 'left' | 'center'
}

export default function AccentLine({ className = '', align = 'left' }: AccentLineProps) {
  return (
    <div className={`flex h-[3px] w-10 ${align === 'center' ? 'mx-auto' : ''} ${className}`}>
      <span className="w-1/2 bg-green" />
      <span className="w-1/2 bg-fuchsia" />
    </div>
  )
}
