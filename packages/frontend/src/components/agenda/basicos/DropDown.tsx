interface DropDownProps
{
	opcion: string;
	setOpcion: (opcion: string) => void;
	opciones: string[];
}

function DropDown({ opcion, setOpcion, opciones }: DropDownProps)
{
	return (
		<select
			id='filtro-dia'
			value={opcion}
			onChange={e => setOpcion(e.target.value)}
			className='bg-transparent text-sm font-bold text-gray-700 focus:outline-none cursor-pointer pr-1'
		>
			{opciones.map(opcion => (
				<option key={opcion} value={opcion}>
					{opcion}
				</option>
			))}
		</select>
	);
}

export default DropDown;
