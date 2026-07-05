import { ReactNode } from 'react';

interface SelectLableProps
{
	titulo: string;
	subTitulo: string;
	iconoSubTitulo: ReactNode;
}

function SelectLabel({ titulo, subTitulo, iconoSubTitulo }: SelectLableProps)
{
	return (
		<div className='flex flex-col py-1'>
			<span className='font-semibold text-gray-800 leading-tight'>{titulo}</span>
			<span className='text-xs text-gray-500 leading-tight flex items-center gap-1'>
				{iconoSubTitulo} {subTitulo}
			</span>
		</div>
	);
}

export default SelectLabel;
