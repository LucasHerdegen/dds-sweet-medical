'use client';

import { colorPorEstado } from '@/app/paciente/utils/ColorPorEstado';
import { Turno } from '@/app/types/Turno';

import { useCarrito } from '@/custom-hooks/useCarrito';

import { ReactNode } from 'react';
import { FaCartPlus } from 'react-icons/fa';
import Button from './Button';

interface Props
{
	turno: Turno;
	ButtonCarrito?: ReactNode;
	children?: React.ReactNode;
}

function formatearFecha(fechaISO: string): string
{
	const fecha = new Date(fechaISO);
	return fecha.toLocaleDateString('es-AR', {
		weekday: 'long',
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'America/Argentina/Buenos_Aires'
	});
}

function formatearHora(fechaISO: string): string
{
	const fecha = new Date(fechaISO);
	return fecha.toLocaleTimeString('es-AR', {
		hour: '2-digit',
		minute: '2-digit',
		hour12: false,
		timeZone: 'America/Argentina/Buenos_Aires'
	});
}

function formatearCosto(costo: number): string
{
	return costo.toLocaleString('es-AR', {
		style: 'currency',
		currency: 'ARS',
		minimumFractionDigits: 0
	});
}

export default function TurnoCard({ turno, ButtonCarrito, children }: Props)
{
	const servicio = turno.especialidad ?? turno.practica;
	const tipoServicio = turno.especialidad ? 'Especialidad' : 'Práctica';

	return (
		<article className='bg-white rounded-2xl border border-border shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 overflow-hidden'>
			<div className='flex items-center justify-between px-5 py-3 bg-surface border-b border-border'>
				<div className='flex items-center gap-2'>
					<div className={`w-2 h-2 rounded-full  ${colorPorEstado[turno.estado].punto}`} />
					<span
						className={`text-xs font-semibold  uppercase tracking-wide ${colorPorEstado[turno.estado].texto}`}
					>
						{turno.estado}
					</span>
				</div>
				<span className='text-xs text-muted'>
					{tipoServicio}
				</span>
			</div>

			{/* Body */}
			<div className='p-5 space-y-4'>
				{/* Servicio */}
				{servicio && (
					<h3 className='text-base font-bold text-foreground leading-tight'>
						{servicio.nombre}
					</h3>
				)}

				{/* Médico */}
				<div className='flex items-start gap-3'>
					<div className='w-9 h-9 rounded-full bg-swiss-light flex items-center justify-center shrink-0 mt-0.5'>
						<svg
							xmlns='http://www.w3.org/2000/svg'
							className='w-4 h-4 text-swiss'
							fill='none'
							viewBox='0 0 24 24'
							stroke='currentColor'
							strokeWidth={2}
						>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								d='M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z'
							/>
						</svg>
					</div>
					<div>
						<p className='text-sm font-semibold text-foreground'>
							Dr. {turno.medico.nombre}
						</p>
						<p className='text-xs text-muted'>
							Mat. {turno.medico.matricula}
						</p>
					</div>
				</div>

				{/* Sede */}
				<div className='flex items-start gap-3'>
					<div className='w-9 h-9 rounded-full bg-info/10 flex items-center justify-center shrink-0 mt-0.5'>
						<svg
							xmlns='http://www.w3.org/2000/svg'
							className='w-4 h-4 text-info'
							fill='none'
							viewBox='0 0 24 24'
							stroke='currentColor'
							strokeWidth={2}
						>
							<path strokeLinecap='round' strokeLinejoin='round' d='M15 10.5a3 3 0 11-6 0 3 3 0 016 0z' />
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								d='M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z'
							/>
						</svg>
					</div>
					<div>
						<p className='text-sm font-semibold text-foreground'>
							{turno.sede.nombre}
						</p>
						<p className='text-xs text-muted'>
							{turno.sede.direccion}
						</p>
					</div>
				</div>

				{/* Fecha y Hora */}
				<div className='flex items-start gap-3'>
					<div className='w-9 h-9 rounded-full bg-warning/10 flex items-center justify-center shrink-0 mt-0.5'>
						<svg
							xmlns='http://www.w3.org/2000/svg'
							className='w-4 h-4 text-warning'
							fill='none'
							viewBox='0 0 24 24'
							stroke='currentColor'
							strokeWidth={2}
						>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								d='M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5'
							/>
						</svg>
					</div>
					<div>
						<p className='text-sm font-semibold text-foreground capitalize'>
							{formatearFecha(turno.fechaHora)}
						</p>
						<p className='text-xs text-muted'>
							{formatearHora(turno.fechaHora)} hs
						</p>
					</div>
				</div>
			</div>

			{/* Footer con costo */}
			<div className='px-5 py-3 bg-surface border-t border-border grid grid-container grid-cols-2 '>
				<div className='flex items-center'>
					<span className='text-xs text-muted mr-2'>Costo estimado</span>
					<span className='text-lg font-bold text-swiss'>
						{formatearCosto(turno.costo)}
					</span>
				</div>
				<div className='flex justify-end'>
					{ButtonCarrito}
				</div>
			</div>

			{children && (
				<div className='px-5 py-3 border-t border-border flex justify-end gap-3'>
					{children}
				</div>
			)}
		</article>
	);
}
