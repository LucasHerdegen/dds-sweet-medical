'use client';

interface Props
{
	onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
	text: string;
	className?: string;
	type?: 'button' | 'submit' | 'reset';
	disabled?: boolean;
}

export default function Button({ text, onClick, className = '', type = 'button', disabled = false }: Props)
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
			{text}
		</button>
	);
}
