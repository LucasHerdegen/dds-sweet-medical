import React, { forwardRef } from 'react';

interface CheckboxFieldProps extends React.InputHTMLAttributes<HTMLInputElement>
{
	label: string;
}

const CheckboxField = forwardRef<HTMLInputElement, CheckboxFieldProps>(
	({ label, className = '', ...props }, ref) =>
	{
		return (
			<label className={`flex items-center ${className}`}>
				<input
					type='checkbox'
					ref={ref}
					className='mr-2'
					{...props}
				/>
				<span className='text-gray-700'>{label}</span>
			</label>
		);
	}
);

CheckboxField.displayName = 'CheckboxField';

export default CheckboxField;
