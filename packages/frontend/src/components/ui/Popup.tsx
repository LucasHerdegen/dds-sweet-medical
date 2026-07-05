import { ReactNode } from 'react';
import Button from './Button';

interface PopupButton
{
	text: string;
	onClick: () => void;
	className?: string;
	bgColor?: string;
	textColor?: string;
}

interface PopupProps
{
	isOpen: boolean;
	title: string;
	description?: string;
	icon?: ReactNode;
	buttons: PopupButton[];
}

export default function Popup({ isOpen, title, description, icon, buttons }: PopupProps)
{
	if (!isOpen) return null;

	return (
		<div className='fixed inset-0 flex items-center justify-center bg-black/40 z-50 transition-opacity'>
			<div className='bg-white p-8 rounded-2xl shadow-2xl flex flex-col items-center max-w-sm w-full mx-4 animate-fade-in-up'>
				{icon && (
					<div className='mb-4'>
						{icon}
					</div>
				)}
				<h2 className='text-2xl font-bold text-gray-800 mb-2 text-center'>{title}</h2>
				{description && <p className='text-gray-600 text-center mb-6'>{description}</p>}

				{buttons.length > 0 && (
					<div className='flex gap-3 w-full justify-center mt-2'>
						{buttons.map((btn, idx) => (
							<Button
								key={idx}
								text={btn.text}
								onClick={btn.onClick}
								bgColor={btn.bgColor}
								textColor={btn.textColor}
								className={`flex-1 ${btn.className || ''}`}
							/>
						))}
					</div>
				)}
			</div>
		</div>
	);
}
