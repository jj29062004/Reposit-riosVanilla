document.addEventListener('DOMContentLoaded', () => {
    const titulo = document.querySelector('.tiulo');
    const subtitulo = document.querySelector('.subtitulo');
    const bio= document.querySelector('#bio');
    const imagem = document.querySelector('.imagem');
    const blog = document.querySelector('.blog')
    const seguidores = document.querySelector('.seguidores')
    const seguindo = document.querySelector('.seguindo')
    const local = document.querySelector('.local')
    const publicRepos = document.querySelector('.publicRepos')
    const criadoEm = document.querySelector('.criadoEm')
    
    const fecthdata = async () => {
        const responseUser = await fetch('https://api.github.com/users/jj29062004')
        const dataUser = await responseUser.json()
        imagem.src = dataUser.avatar_url
        imagem.alt = 'imagem de ${dataUser.login}'
        titulo.innerHTML = dataUser.name
        subtitulo.innerHTML = dataUser.login
        bio.innerHTML = dataUser.bio
        if(blog !== "") blog.innerHTML = `Blog: ${dataUser.bio}`
        seguidores.innerHTML = `Seguidores: ${dataUser.followers}`
        seguindo.innerHTML =  `Seguindo: ${dataUser.following}`
        if(dataUser.location !==null)local.innerHTML = `Cidade: ${dataUser.location}`
        publicRepos.innerHTML = `Repositórios Públicos: ${dataUser.public_repos}`
        criadoEm.innerHTML = `Criado em: ${new Date (dataUser.created_at).toLocaleDateString ('pt-BR', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',

        })}`
       
        const fechrrepos = await fetch('https://api.github.com/users/jj29062004/repos')
        const datarepos = await fechrrepos.json()
        console.log(datarepos)
    }
     fecthdata()

    })