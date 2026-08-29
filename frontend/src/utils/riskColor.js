export const riskBadgeClass = s => s>=0.7?'badge-red':s>=0.4?'badge-amber':'badge-green'
export const riskLabel      = s => s>=0.7?'High risk':s>=0.4?'Medium risk':'Low risk'
export const riskBarColor   = s => s>=0.7?'#dc2626':s>=0.4?'#d97706':'#16a34a'
export const riskBorderClass= s => s>=0.7?'border-red-200 bg-red-50':s>=0.4?'border-amber-200 bg-amber-50':'border-border bg-surface'
