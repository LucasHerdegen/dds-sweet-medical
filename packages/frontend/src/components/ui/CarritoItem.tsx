import { useCarrito } from '@/custom-hooks/useCarrito';
import { Turno } from '@/utils/types/Turno';
import { Dispatch, SetStateAction, useContext, useState } from 'react';
import { MdCheckBox } from 'react-icons/md';
import { RiCloseCircleFill } from 'react-icons/ri';
import Button from './Button';
import InformationSpan from './InformationSpan';
import Popup from './Popup';
import TurnoCard from './TurnoCard';

interface Props
{
	turno: Turno;
	disabled: boolean;
	selected: boolean;
	setTurnos: Dispatch<SetStateAction<Turno[]>>;
}

export default function CarritoCard({ turno, disabled, setTurnos, selected }: Props)
{
	const { removeFromCarrito } = useCarrito();
	const [isOpen, setIsOpen] = useState(false);

	const handleCheckChange = (e: React.ChangeEvent<HTMLInputElement>) =>
	{
		if (e.target.checked)
			setTurnos(prev => [...prev, turno]);
		else
			setTurnos(prev => prev.filter(t => t.id != turno.id));
	};

	return (
		<div>
			<div className={`grid grid-container grid-cols-8 p-2 ${selected && 'bg-swiss/50'} rounded-xl`}>
				<div className='col-span-1 flex align-center justify-center'>
					<input
						type='checkbox'
						className='accent-swiss w-6.5'
						checked={selected}
						onChange={handleCheckChange}
						disabled={disabled}
					/>
				</div>
				<div className={`col-span-7`}>
					<TurnoCard turno={turno}>
						<Button
							text='Eliminar'
							icono={<RiCloseCircleFill />}
							onClick={() => setIsOpen(true)}
						/>
					</TurnoCard>
				</div>
			</div>
			<Popup
				isOpen={isOpen}
				title='¿Eliminar turno?'
				description='Si confirma, el turno será eliminado del carrito'
				buttons={[
					{ text: 'Volver', onClick: () => setIsOpen(false), className: '!bg-gray-200 !text-gray-700' },
					{ text: 'Confirmar', onClick: () => removeFromCarrito(turno.id) }
				]}
			/>
		</div>
	);
}
