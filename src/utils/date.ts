export const formatDate = (dateInput: string | Date | undefined): string => {
  if (dateInput == undefined) return ''
  const date = new Date(dateInput)
  const now = new Date()

  const diffMs = now.getTime() - date.getTime()
  const diffSeconds = Math.floor(diffMs / 1000)
  const diffMinutes = Math.floor(diffSeconds / 60)
  const diffHours = Math.floor(diffMinutes / 60)
  const diffDays = Math.floor(diffHours / 24)

  const isSameYear = now.getFullYear() === date.getFullYear()
  if (diffDays < 7) {
    if (diffDays >= 1) return `${diffDays}d`
    if (diffHours >= 1) return `${diffHours}h`
    if (diffMinutes >= 1) return `${diffMinutes}m`
    return 'Just now'
  }

  const options: Intl.DateTimeFormatOptions = isSameYear
    ? { month: 'long', day: 'numeric' }
    : { month: 'long', day: 'numeric', year: 'numeric' }

  return date.toLocaleDateString('en-US', options)
}
