import { ReactNode } from 'react';
import Button from './Button';

interface Props
{
	titulo: string;
	estaAbierto: boolean;
	onConfirmar: () => void;
	onCancelar?: () => void;
	disabledConfirmar?: boolean;
	isLoading?: boolean;
	children?: ReactNode;
}

export default function Modal({ titulo, estaAbierto, onConfirmar, onCancelar, disabledConfirmar, isLoading, children }: Props)
{
	if (!estaAbierto)
		return null;

	return (
		<div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4'>
			<div className='bg-white rounded-xl shadow-lg p-6 w-full max-w-md' onClick={e => e.stopPropagation()}>
				<h2 className='text-xl font-bold text-gray-800 mb-2'>{titulo}</h2>
				<hr className='mb-3' />
				{children}
				{children && <hr className='mt-3' />}
				<div className='flex justify-end gap-3 mt-5'>
					{onCancelar && (
						<Button
							text='Volver'
							onClick={() =>
							{
								if (!isLoading) onCancelar();
							}}
							disabled={isLoading}
							className='!bg-gray-200 !text-gray-700'
						/>
					)}
					<Button text={isLoading ? 'Cargando...' : 'Confirmar'} onClick={onConfirmar} disabled={disabledConfirmar || isLoading} />
				</div>
			</div>
		</div>
	);
}
