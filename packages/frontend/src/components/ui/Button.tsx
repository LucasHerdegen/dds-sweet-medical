'use client';

import { ReactNode } from 'react';

interface Props
{
	onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
	text: string;
	icono?: ReactNode;
	className?: string;
	disabled?: boolean;
}

export default function Button({ text, onClick, className = '', icono }: Props)
{
	return (
		<button
			onClick={onClick}
			className={`bg-swiss text-white font-bold py-2 px-4 rounded-md hover:opacity-90 transition hover:cursor-pointer flex items-center gap-x-2 ${className}`}
		>
			{icono}
			{text}
		</button>
	);
}
