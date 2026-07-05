import { ReactNode } from 'react';

interface ColumnaProps
{
	titulo: ReactNode;
	tituloClassName?: string;
	columnaClassName?: string;
	children?: ReactNode;
	aria_label?: string;
}

function Columna({ titulo, tituloClassName, columnaClassName, children, aria_label }: ColumnaProps)
{
	return (
		<section aria-label={aria_label} className={`border-r border-gray-300 ${columnaClassName}`}>
			<header
				tabIndex={0}
				className={`h-[60px] flex items-center justify-center font-semibold  border-b border-gray-500 sticky top-0 bg-gray-100 z-30 ${tituloClassName}`}
			>
				{titulo}
			</header>
			{children}
		</section>
	);
}

export default Columna;
