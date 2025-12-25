let input = document.querySelector(".get-repos input")
let get_reposBtn = document.querySelector(".get-repos button")
let reposData = document.querySelector(".show-data");

get_reposBtn.addEventListener('click',()=>{
    if(input.value === ""){
       reposData.innerHTML = `<span>Please write Github username</span>`
    }
    else{
        fetch(`https://api.github.com/users/${input.value}/repos`)
        .then((res)=>{
            return res.json()
        })
        .then((data)=>{

            reposData.innerHTML =""
            data.forEach(repo => {
                let mainDiv = document.createElement('div')
                let repoName = document.createTextNode(repo.name);
                mainDiv.appendChild(repoName)

                let urlRepo = document.createElement('a')

                let urlText = document.createTextNode('visit')

                urlRepo.href = `https://github.com/${input.value}/${repo.name}`;
                urlRepo.setAttribute('target','_blank')

                let starsSpan = document.createElement('span')

                let starsText = document.createTextNode(`${repo.stargazers_count} stars`)

                let buttonsDiv= document.createElement('div')
                buttonsDiv.className='repo-buttons'

                buttonsDiv.appendChild(starsSpan)
                buttonsDiv.appendChild(urlRepo)

                mainDiv.appendChild(buttonsDiv)

                starsSpan.appendChild(starsText)
                urlRepo.appendChild(urlText)
                reposData.appendChild(mainDiv)
                mainDiv.className= 'repo'
            });
        })
    }
})