export const formatDateTime = (dateValue: string | number | Date) => {
  const date = new Date(dateValue)

  const time = date.toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true, 
  })

  const datePart = date.toLocaleDateString([], {
    month: 'short',
    day: 'numeric',
  })

  return `${time} - ${datePart}`
}
