import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs))
}

export const calculateTimeLeft = () => {
	const now = new Date()
	const endOfYear = new Date(now.getFullYear(), 11, 31, 23, 59, 59)
	const difference = endOfYear.getTime() - now.getTime()

	if (difference <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }

	return {
		days: Math.floor(difference / (1000 * 60 * 60 * 24)),
		hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
		minutes: Math.floor((difference / (1000 * 60)) % 60),
		seconds: Math.floor((difference / 1000) % 60),
	}
}
