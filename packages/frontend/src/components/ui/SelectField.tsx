import React, { forwardRef } from 'react';

export interface SelectOption {
	value: string;
	label: string;
}

interface SelectFieldProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
	label: string;
	error?: string;
	options: SelectOption[];
}

const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(
	({ label, error, options, className = '', ...props }, ref) => {
		return (
			<div className={`flex flex-col ${className}`}>
				<label className='mb-1 text-gray-700'>{label}</label>
				<select
					ref={ref}
					className='w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-swiss text-black'
					{...props}
				>
					{options.map((opt) => (
						<option key={opt.value} value={opt.value}>
							{opt.label}
						</option>
					))}
				</select>
				{error && <span className='text-red-500 text-sm mt-1'>{error}</span>}
			</div>
		);
	}
);

SelectField.displayName = 'SelectField';

export default SelectField;
