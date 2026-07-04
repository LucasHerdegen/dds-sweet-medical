import ProtectedRoute from '@/components/layout/ProtectedRoute';

export default function NotificacionesLayout({ children }: { children: React.ReactNode; })
{
	return (
		<ProtectedRoute>
			{children}
		</ProtectedRoute>
	);
}
