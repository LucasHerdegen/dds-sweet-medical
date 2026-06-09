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
					className='hover:bg-gray-700 px-1 py-2 rounded-md text-sm font-medium'
					onClick={onClick}
				>
					{text}
				</Link>
			)}
		</>
	);
}
