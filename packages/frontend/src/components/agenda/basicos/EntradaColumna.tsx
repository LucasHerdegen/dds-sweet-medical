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
	if (onClick)
	{
		return (
			<button
				type='button'
				className={`w-full flex justify-center border-b border-gray-400 last:border-b-0 bg-white items-center ${className}`}
				onClick={onClick}
				style={{ height, width }}
				aria-label={aria_label}
			>
				{children}
			</button>
		);
	}

	return (
		<div
			className={`w-full flex justify-center border-b border-gray-400 last:border-b-0 bg-white items-center focus-visible:outline-none focus-visible:bg-gray-100 ${
				onClick ? 'cursor-pointer' : ''
			} ${className}`}
			onClick={onClick}
			onKeyDown={e =>
			{
				if (onClick && (e.key === 'Enter' || e.key === ' '))
				{
					e.preventDefault();
					onClick(e as any);
				}
			}}
			style={{ height, width }}
			aria-label={aria_label}
			tabIndex={onClick ? 0 : undefined}
			role={onClick ? 'button' : undefined}
		>
			{children}
		</div>
	);
}

export default EntradaColumna;
