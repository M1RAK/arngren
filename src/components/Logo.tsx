import Image from 'next/image'
import ArngrenLogo from '@/assets/logo.png'

export default function Logo({ className = '' }: { className?: string }) {
	return (
		<span className={`inline-flex items-center gap-2 ${className}`}>
			<Image
				src={ArngrenLogo}
				alt='arngren logo'
				width={48}
				height={48}
			/>
			<span className='font-display text-xl font-extrabold tracking-wide text-ink sm:text-2xl'>
				ARNGREN
			</span>
		</span>
	)
}
