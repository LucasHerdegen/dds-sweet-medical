import { ReactNode } from 'react';

interface EntradaColumnaProps
{
	className?: string;
	onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
	width?: number;
	height?: number;
	children?: ReactNode;
	aria_label?: string;
}

function EntradaColumna({ className, onClick, height, width, children, aria_label }: EntradaColumnaProps)
{
	return (
		<div
			className={`flex justify-center border-b border-gray-400 last:border-b-0 bg-white items-center ${className}`}
			onClick={onClick}
			style={{ height, width }}
			aria-label={aria_label}
			tabIndex={0}
		>
			{children}
		</div>
	);
}

export default EntradaColumna;
