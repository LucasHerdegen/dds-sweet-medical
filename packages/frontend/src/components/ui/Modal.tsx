import Button from './Button';

interface ModalProps
{
	motivo: string;
	onChangeMotivo: (motivo: string) => void;
	estaAbierto: boolean;
	onConfirmar: () => void;
	onCancelar: () => void;
}

export default function Modal({ motivo, onChangeMotivo, estaAbierto, onConfirmar, onCancelar }: ModalProps)
{
	if (!estaAbierto)
		return null;

	return (
		<div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4' onClick={onCancelar}>
			<div className='bg-white rounded-xl shadow-lg p-6 w-full max-w-md' onClick={e => e.stopPropagation()}>
				<h2 className='text-xl font-bold text-gray-800 mb-2'>Cancelar turno</h2>
				<textarea
					value={motivo}
					onChange={e => onChangeMotivo(e.target.value)}
					placeholder='Escribe el motivo...'
					className='w-full border border-gray-300 rounded-md p-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-swiss resize-none'
				/>
				<div className='flex justify-end gap-3 mt-5'>
					<Button
						text='Volver'
						onClick={() =>
						{
							onCancelar();
						}}
						className='!bg-gray-200 !text-gray-700'
					/>
					<Button text='Confirmar' onClick={onConfirmar} disabled={motivo.trim() === ''} />
				</div>
			</div>
		</div>
	);
}
