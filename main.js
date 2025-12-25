let input = document.querySelector(".get-repos input")
let get_reposBtn = document.querySelector(".get-repos button")
let reposData = document.querySelector(".show-data");

get_reposBtn.addEventListener('click',()=>{
    if(input.value === ""){
       reposData.innerHTML = `<span>Please write Github username</span>`
    }
    else{
        fetch('https://api.github.com/users/mahmodawny/repos')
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

                urlRepo.href = `https://github.com/mahmodawny/${repo.name}`;
                urlRepo.setAttribute('target','_blank')



                urlRepo.appendChild(urlText)
                mainDiv.appendChild(urlRepo)
                reposData.appendChild(mainDiv)
            });
        })
    }
})