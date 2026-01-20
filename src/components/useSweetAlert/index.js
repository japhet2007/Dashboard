import Swal from 'sweetalert2'

export function useSweetAlert() {
  const info = (message) => {
    Swal.fire({
      icon: 'info',
      title: 'Information',
      text: message,
      confirmButtonColor: '#000',
    })
  }

  const confirmDelete = (message, callback) => {
    Swal.fire({
      icon: 'warning',
      title: 'Confirmation',
      text: message,
      showCancelButton: true,
      confirmButtonText: 'Supprimer',
      confirmButtonColor: '#d33',
      cancelButtonText: 'Annuler',
    }).then((result) => {
      if (result.isConfirmed) callback()
    })
  }

  return { info, confirmDelete }
}
