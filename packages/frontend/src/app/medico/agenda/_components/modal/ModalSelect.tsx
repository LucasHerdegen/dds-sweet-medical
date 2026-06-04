import { Select } from 'antd';

interface ModalSelectProps
{
	value: string;
	onChange: (id: string) => void;
	options: { label: string; value: string; }[];
}

export default function ModalSelect({ value, onChange, options }: ModalSelectProps)
{
	return (
		<Select
			showSearch
			value={value}
			onChange={onChange}
			options={options}
			className='w-full font-semibold'
			filterOption={(input: string, option?: { label: string; value: string; }) =>
				(option?.label ?? '').toLowerCase().includes(input.toLowerCase())}
		/>
	);
}
