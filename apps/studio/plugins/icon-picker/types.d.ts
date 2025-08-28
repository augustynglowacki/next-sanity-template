declare module '*.svg' {
  // For Next.js
  const content: {
    src: string
    height: number
    width: number
  }
  
  // Allow direct string access for compatibility
  export default content
} 