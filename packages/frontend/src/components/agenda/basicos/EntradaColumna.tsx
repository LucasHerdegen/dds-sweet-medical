import { KeyboardEvent, MouseEvent, ReactNode } from 'react';

interface EntradaColumnaProps
{
	className?: string;
	onClick?: (event: MouseEvent<HTMLDivElement> | MouseEvent<HTMLButtonElement> | KeyboardEvent<HTMLDivElement>) => void;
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

	const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) =>
	{
		if (!onClick)
			return;

		if (e.key === 'Enter' || e.key === ' ')
		{
			e.preventDefault();
			(onClick as (event: KeyboardEvent<HTMLDivElement>) => void)(e);
		}
	};

	return (
		<div
			className={`w-full flex justify-center border-b border-gray-400 last:border-b-0 bg-white items-center focus-visible:outline-none focus-visible:bg-gray-100 ${
				onClick ? 'cursor-pointer' : ''
			} ${className}`}
			onClick={onClick}
			onKeyDown={handleKeyDown}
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
