document.addEventListener('DOMContentLoaded', () => {
    const titulo = window.document.querySelector('.tiulo');
    const subtitulo = window.document.querySelector('.subtitulo');
    const bio= window.document.querySelector('#bio');

    const fecthdata = async () => {
        const responseUser = await fetch('https://api.github.com/users/jj29062004')
        const dataUser = await responseUser.json()
        const fechrrepos = await fetch('https://api.github.com/users/jj29062004/repos')
        const datarepos = await fechrrepos.json()
        console.log(datarepos)
    }
     fecthdata()

})