import { ReactNode } from 'react';

interface EntradaColumnaProps
{
	className?: string;
	onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
	width?: number;
	height?: number;
	children?: ReactNode;
}

function EntradaColumna({ className, onClick, height, width, children }: EntradaColumnaProps)
{
	return (
		<div
			className={`flex justify-center border-b border-gray-400 last:border-b-0 bg-white items-center ${className}`}
			onClick={onClick}
			style={{ height, width }}
		>
			{children}
		</div>
	);
}

export default EntradaColumna;
