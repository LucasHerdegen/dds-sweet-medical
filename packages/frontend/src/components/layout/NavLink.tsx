import Link from 'next/link';

interface Props
{
	condition: boolean;
	href: string;
	text: string;
	onClick?: () => void;
}

export default function NavLink({ condition, href, text, onClick }: Props)
{
	return (
		<>
			{condition && (
				<Link
					href={href}
					className='text-white/90 hover:text-white hover:bg-white/15 px-3 py-2 rounded-lg text-base font-semibold transition-all duration-200'
					onClick={onClick}
				>
					{text}
				</Link>
			)}
		</>
	);
}
