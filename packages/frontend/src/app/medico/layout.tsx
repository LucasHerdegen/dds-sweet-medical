import ProtectedRoute from '@/components/layout/ProtectedRoute';

export default function MedicoLayout({ children }: { children: React.ReactNode; })
{
	return (
		<ProtectedRoute allowedRoles={['MEDICO']}>
			{children}
		</ProtectedRoute>
	);
}
