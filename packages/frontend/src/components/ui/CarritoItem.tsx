import { Turno } from '@/app/types/Turno';
import { useCarrito } from '@/custom-hooks/useCarrito';
import { Dispatch, SetStateAction, useContext, useState } from 'react';
import { MdCheckBox } from 'react-icons/md';
import { RiCloseCircleFill } from 'react-icons/ri';
import Button from './Button';
import InformationSpan from './InformationSpan';
import TurnoCard from './TurnoCard';

interface Props
{
	turno: Turno;
	disabled: boolean;
	setTurnos: Dispatch<SetStateAction<Turno[]>>;
}

export default function CarritoCard({ turno, disabled, setTurnos }: Props)
{
	const { removeFromCarrito } = useCarrito();
	const [selected, setSelected] = useState(false);

	const handleCheckChange = (e: React.ChangeEvent<HTMLInputElement>) =>
	{
		setSelected(e.target.checked);

		if (e.target.checked)
			setTurnos(prev => [...prev, turno]);
		else
			setTurnos(prev => prev.filter(t => t.id != turno.id));
	};

	return (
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
				<TurnoCard
					turno={turno}
					ButtonCarrito={
						<Button
							text='Eliminar'
							icono={<RiCloseCircleFill />}
							onClick={() => removeFromCarrito(turno.id)}
						/>
					}
				/>
			</div>
		</div>
	);
}
