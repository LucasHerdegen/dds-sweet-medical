import React, { forwardRef } from 'react';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement>
{
	label: string;
	error?: string;
}

const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
	({ label, error, className = '', ...props }, ref) =>
	{
		return (
			<div className={`flex flex-col ${className}`}>
				<label className='mb-1 text-gray-700'>{label}</label>
				<input
					ref={ref}
					className='w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-swiss text-black'
					{...props}
				/>
				{error && <span className='text-red-500 text-sm mt-1'>{error}</span>}
			</div>
		);
	}
);

InputField.displayName = 'InputField';

export default InputField;
