import Swal from 'sweetalert2';

export const Toast = Swal.mixin({
	toast: true,
	position: 'bottom-end',
	timerProgressBar: true,
	timer: 2500
});
