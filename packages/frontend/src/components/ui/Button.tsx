'use client';

interface Props
{
	onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
	text: string;
	className?: string;
	disabled?: boolean;
}

export default function Button({ text, onClick, className = '', disabled }: Props)
{
	return (
		<button
			onClick={onClick}
			className={`bg-swiss text-white font-bold py-2 px-4 rounded-md hover:opacity-90 transition hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
			disabled={disabled}
		>
			{text}
		</button>
	);
}
