import { ReactNode } from 'react';

interface EntradaColumnaProps
{
	className?: string;
	width?: number;
	height?: number;
	children?: ReactNode;
}

function EntradaColumna({ className, height, width, children }: EntradaColumnaProps)
{
	return (
		<div
			className={`flex justify-center border-b border-gray-400 last:border-b-0 bg-white items-center ${className}`}
			style={{ height, width }}
		>
			{children}
		</div>
	);
}

export default EntradaColumna;
