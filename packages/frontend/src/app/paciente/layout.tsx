import ProtectedRoute from '@/components/layout/ProtectedRoute';

export default function PacienteLayout({ children }: { children: React.ReactNode; })
{
	return (
		<ProtectedRoute allowedRoles={['PACIENTE']}>
			{children}
		</ProtectedRoute>
	);
}
