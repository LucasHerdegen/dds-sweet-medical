interface Props
{
	Icon: React.ElementType,
	texto: string
}

export default function IconTextItem({Icon, texto}: Props) 
{
	return (
			<div className="flex items-center my-2">
				<Icon className='text-swiss'/>
				<h1 className="ml-2">{texto}</h1>
			</div>
	)
}