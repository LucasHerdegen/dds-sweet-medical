import { ReactNode } from "react";

interface Props
{
	Icon: React.ElementType;
	textoPrincipal: string;
	textoSecundario?: string;
	children?: ReactNode;
}

export default function IconTextItem({ Icon, textoPrincipal, textoSecundario, children }: Props)
{
	return (
		<div className='flex items-start gap-3'>
			<div className='w-9 h-9 rounded-full bg-warning/10 flex items-center justify-center shrink-0 mt-0.5'>
				<Icon className='w-4 h-4 text-warning'/>
			</div>
			<div>
				<p className='text-sm font-semibold text-foreground'>
					{textoPrincipal}
				</p>
				<p className='text-xs text-muted'>
					{textoSecundario}
				</p>
			</div>
			{children}
		</div>
	);
}
