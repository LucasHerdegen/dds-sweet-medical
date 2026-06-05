import { boolean } from 'zod';
import Button from './Button';
import { ReactNode } from 'react';

interface Props
{
	titulo: string;
	estaAbierto: boolean;
	onConfirmar: () => void;
	onCancelar: () => void;
	disabledConfirmar?: boolean
	children?: ReactNode
}

export default function Modal({ titulo, estaAbierto, onConfirmar, onCancelar, disabledConfirmar, children }: Props)
{
	if (!estaAbierto)
		return null;

	return (
		<div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4' >
			<div className='bg-white rounded-xl shadow-lg p-6 w-full max-w-md' onClick={e => e.stopPropagation()}>
				<h2 className='text-xl font-bold text-gray-800 mb-2'>{titulo}</h2>
				<hr className='mb-3'/>
				{children}
				{children && <hr className='mt-3'/>}
				<div className='flex justify-end gap-3 mt-5'>
					<Button
						text='Volver'
						onClick={() =>
						{
							onCancelar();
						}}
						className='!bg-gray-200 !text-gray-700'
					/>
					<Button text='Confirmar' onClick={onConfirmar} disabled={disabledConfirmar} />
				</div>
			</div>
		</div>
	);
}
