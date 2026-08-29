export default function Badge({variant='gray',children,className=''}){
  const v={blue:'badge-blue',green:'badge-green',red:'badge-red',amber:'badge-amber',gray:'badge-gray'}
  return <span className={`badge ${v[variant]||'badge-gray'} ${className}`}>{children}</span>
}
