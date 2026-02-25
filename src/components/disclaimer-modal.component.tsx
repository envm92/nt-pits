import { useEffect } from 'react'
import '../styles/footer.css';

export default function DisclaimerModal({ isOpen, onClose }) {
	useEffect(() => {
		if (!isOpen) return
		const handleKey = (e) => { if (e.key === 'Escape') onClose() }
		window.addEventListener('keydown', handleKey)
		return () => window.removeEventListener('keydown', handleKey)
	}, [isOpen, onClose])

	if (!isOpen) return null

	return (
		<div
			className='modal-overlay'
			role='dialog'
			aria-modal='true'
			aria-labelledby='disclaimer-title'
			onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
		>
			<div className='modal-card anim-pop-in'>
				<h2 className='modal-card__title' id='disclaimer-title'>
					⚠️ Important Disclaimer
				</h2>

				<div className='modal-card__body'>
					<p>
						<strong>Take5 is designed to support personal reflection and self-awareness.</strong>
					</p>
					<p>
						It does not provide medical advice, diagnosis, or treatment, and it is not a substitute for professional care.
					</p>
					<p>
						If you are experiencing distress or feel you may need support, consider reaching out to a qualified professional
						or a trusted person in your life.
						You are always in control of how and when you use this tool.
					</p>
					<p className='modal-card__note'>
						💛 This tool is here to help you pause and feel a little more grounded.
						It's not here to replace the humans who care about you.
					</p>
				</div>

				<button
					className='modal-card__close'
					onClick={onClose}
					aria-label='Close disclaimer'
				>
					Got it
				</button>
			</div>
		</div>
	)
}