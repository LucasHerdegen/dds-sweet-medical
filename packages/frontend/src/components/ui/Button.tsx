'use client';

import { ReactNode } from 'react';

interface Props
{
	onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
	text: string;
	icono?: ReactNode;
	className?: string;
	type?: 'button' | 'submit' | 'reset';
	disabled?: boolean;
	icono?: ReactNode;
}

export default function Button({ text, onClick, className = '', type = 'button', disabled = false, icono }: Props)
{
	return (
		<button
			type={type}
			onClick={onClick}
			disabled={disabled}
			className={`bg-swiss text-white font-bold py-2 px-4 rounded-md transition 
                ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-90 hover:cursor-pointer'} 
                ${className}`}
		>
			{icono}
			{text}
		</button>
	);
}
