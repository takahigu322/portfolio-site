export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ""

// next/link and _next assets get basePath automatically; raw public/ paths do not.
export function withBasePath(path: string) {
  return `${basePath}${path}`
}

export function scrollToSection(href: string) {
  const element = document.getElementById(href.replace("#", ""))
  if (!element) return false
  element.scrollIntoView({ behavior: "smooth", block: "start" })
  return true
}
