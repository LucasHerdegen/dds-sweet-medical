import PublicRoute from '@/components/layout/PublicRoute';

export default function LoginLayout({ children }: { children: React.ReactNode; })
{
	return (
		<PublicRoute>
			{children}
		</PublicRoute>
	);
}
