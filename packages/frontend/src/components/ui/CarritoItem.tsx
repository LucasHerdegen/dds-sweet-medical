import { useCarrito } from '@/custom-hooks/useCarrito';
import { Turno } from '@/types/Turno';
import { Dispatch, SetStateAction, useContext, useState } from 'react';
import { FaTimes } from 'react-icons/fa';
import { MdCheckBox } from 'react-icons/md';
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
		if (selected)
			setTurnos(prev => [...prev, turno]);
		else
			setTurnos(prev => prev.filter(t => t.id == turno.id));
	};

	return (
		<div className='grid grid-container grid-cols-8 p-2'>
			<div className='col-span-1 flex align-center justify-center'>
				<input type='checkbox' className='accent-swiss w-6.5' checked={selected} onChange={handleCheckChange} />
			</div>
			<div className={`col-span-7 ${selected && 'bg-swiss'}`}>
				<TurnoCard turno={turno} />
			</div>
		</div>
	);
}
