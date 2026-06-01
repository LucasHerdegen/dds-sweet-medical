import { IoIosInformationCircle } from 'react-icons/io';

interface Props
{
	texto: string;
}

export default function InformationSpan({ texto }: Props)
{
	return (
		<span className='flex items-center gap-x-1 '>
			<IoIosInformationCircle className='text-swiss' />
			{texto}
		</span>
	);
}
