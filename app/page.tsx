'use client'

import { useEffect, useState } from 'react'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { calculateTimeLeft } from '@/lib/utils'

function Home() {
	const [timeLeft, setTimeLeft] = useState(calculateTimeLeft())

	useEffect(() => {
		const timer = setInterval(() => {
			setTimeLeft(calculateTimeLeft())
		}, 1000)

		return () => clearInterval(timer)
	}, [])

	return (
		<main className='flex min-h-screen items-center justify-center bg-foreground/90 p-4'>
			<Card className='w-full max-w-sm text-center shadow-2xl rounded-2xl border-gray-700 bg-background'>
				<CardHeader>
					<CardTitle className='text-2xl font-bold text-black'>
						Finish Strong 💪
					</CardTitle>
				</CardHeader>

				<CardContent className='text-black space-y-4'>
					<div className='text-lg italic text-gray-800 font-medium space-y-1'>
						<p>“Put your head down and just work.”</p>
						<p>— Iman Gadzhi</p>
					</div>

					<p className='text-lg'>
						Time left until the end of {new Date().getFullYear()}:
					</p>

					<div className='grid grid-cols-2 gap-2 font-semibold text-2xl text-white'>
						<div className='bg-gray-700 rounded-xl p-2'>
							<p>{timeLeft.days}</p>
							<span>Days</span>
						</div>
						<div className='bg-gray-700 rounded-xl p-2'>
							<p>{timeLeft.hours}</p>
							<span>Hours</span>
						</div>
						<div className='bg-gray-700 rounded-xl p-2'>
							<p>{timeLeft.minutes}</p>
							<span>Minutes</span>
						</div>
						<div className='bg-gray-700 rounded-xl p-2'>
							<p>{timeLeft.seconds}</p>
							<span>Seconds</span>
						</div>
					</div>
				</CardContent>
			</Card>
		</main>
	)
}

export default Home
