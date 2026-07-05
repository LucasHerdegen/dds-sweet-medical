import { Select } from 'antd';
import { ReactNode } from 'react';

export interface OpcionSelect
{
	value: string;
	label: ReactNode;
	nombre: string;
}

interface ModalSelectProps
{
	value?: string;
	onChange: (id: string) => void;
	options: OpcionSelect[];
	aria_label?: string;
}

export default function ModalSelect({ value, onChange, options, aria_label }: ModalSelectProps)
{
	return (
		<Select
			aria-label={aria_label}
			showSearch
			value={value}
			onChange={onChange}
			optionLabelProp='nombre'
			options={options}
			className='w-full font-semibold'
			filterOption={(input: string, option?: OpcionSelect) =>
				(option?.nombre ?? '').toLowerCase().includes(input.toLowerCase())}
		/>
	);
}
