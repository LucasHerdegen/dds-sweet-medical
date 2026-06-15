'use client';

import { ReactNode } from 'react';

interface Props
{
	onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
	text: string;
	icono?: ReactNode;
	className?: string;
	bgColor?: string;
	textColor?: string;
	type?: 'button' | 'submit' | 'reset' | undefined;
	disabled?: boolean;
}

export default function Button(
	{
		text,
		onClick,
		className = '',
		type = 'button',
		disabled = false,
		icono,
		bgColor = 'bg-swiss',
		textColor = 'text-white'
	}: Props
)
{
	return (
		<button
			type={type}
			onClick={onClick}
			disabled={disabled}
			className={`${bgColor} ${textColor} font-bold py-2 px-4 rounded-md transition 
                ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-90 hover:cursor-pointer'} 
                ${className}`.trim()}
		>
			{icono}
			{text}
		</button>
	);
}
