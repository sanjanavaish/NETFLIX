import React from 'react'

export default function Logo({ className = 'h-8 w-auto', type = 'wordmark' }) {
  if (type === 'icon') {
    // Red Ribbon "N" Logo
    return (
      <svg
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <title>Netflix</title>
        <path d="M20 10 L35 10 L35 90 L20 90 Z" fill="#B9090B" />
        <path d="M65 10 L80 10 L80 90 L65 90 Z" fill="#B9090B" />
        <path
          d="M20 10 L35 10 L80 90 L65 90 Z"
          fill="#E50914"
          filter="drop-shadow(-2px 0px 4px rgba(0,0,0,0.4))"
        />
      </svg>
    )
  }

  // Full "NETFLIX" Wordmark Logo
  return (
    <svg
      viewBox="0 0 110 25"
      fill="#E50914"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <title>Netflix</title>
      {/* N */}
      <path d="M10 0 h3.5 l6 16 v-16 h3 v25 h-3 l-6 -16 v 16 h-3.5 z" />
      {/* E */}
      <path d="M26 0 h9.5 v3 h-6.5 v8 h5.5 v3 h-5.5 v8 h6.5 v3 h-9.5 z" />
      {/* T */}
      <path d="M42.5 3 h-3.5 v-3 h10 v3 h-3.5 v22 h-3 z" />
      {/* F */}
      <path d="M53 0 h9.5 v3 h-6.5 v8 h5.5 v3 h-5.5 v11 h-3 z" />
      {/* L */}
      <path d="M66 0 h3.5 v22 h6.5 v3 h-10 z" />
      {/* I */}
      <path d="M79.5 0 h3.5 v25 h-3.5 z" />
      {/* X */}
      <path d="M87.5 0 h3.5 l3.5 9 l3.5 -9 h3.5 l-5 11 l5 14 h-3.5 l-3.5 -10 l-3.5 10 h-3.5 l5 -14 z" />
    </svg>
  )
}
