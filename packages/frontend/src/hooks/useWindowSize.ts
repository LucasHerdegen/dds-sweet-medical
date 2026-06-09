'use client';

import { useEffect, useState } from 'react';

export function useWindowSize()
{
	const [windowSize, setWindowSize] = useState(
		{
			width: typeof window !== 'undefined' ? window.innerWidth : 0,
			height: typeof window !== 'undefined' ? window.innerHeight : 0
		}
	);

	useEffect(() =>
	{
		const manejarResize = () =>
		{
			setWindowSize({
				width: window.innerWidth,
				height: window.innerHeight
			});
		};

		window.addEventListener('resize', manejarResize);

		return () => window.removeEventListener('resize', manejarResize);
	});

	return windowSize;
}
