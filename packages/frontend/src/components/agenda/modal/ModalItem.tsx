import { ReactNode } from 'react';

interface ModalItemProps
{
	className?: string;
	titulo: string;
	children?: ReactNode;
}

function ModalItem({ className, titulo, children }: ModalItemProps)
{
	return (
		<div className={className}>
			<div className='mb-1 text-sm font-semibold text-gray-700'>{titulo}</div>
			{children}
		</div>
	);
}

export default ModalItem;
