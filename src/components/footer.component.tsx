import { useState } from 'react';
import '../styles/footer.css';
import DisclaimerModal from './disclaimer-modal.component';

export default function Footer() {
	const [modalOpen, setModalOpen] = useState(false);
	return (
		<>

			<footer>
				<div className='disclaimer'>
					<p>This tool is for self-reflection only and is not a medical or diagnostic product.</p>
					<button onClick={() => setModalOpen(true)}>Learn more</button>
				</div>
			</footer>
			<DisclaimerModal
				isOpen={modalOpen}
				onClose={() => setModalOpen(false)}
			/>
		</>

	)
}