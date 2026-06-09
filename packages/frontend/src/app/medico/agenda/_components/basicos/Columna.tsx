import { ReactNode } from 'react';

interface ColumnaProps
{
	titulo: ReactNode;
	tituloClassName?: string;
	columnaClassName?: string;
	children?: ReactNode;
}

function Columna({ titulo, tituloClassName, columnaClassName, children }: ColumnaProps)
{
	return (
		<div className={`border-r border-gray-300 ${columnaClassName}`}>
			<div
				className={`h-[60px] flex items-center justify-center font-semibold  border-b border-gray-500 sticky top-0 bg-gray-100 z-30 ${tituloClassName}`}
			>
				{titulo}
			</div>
			{children}
		</div>
	);
}

export default Columna;
